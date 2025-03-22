// core/outbox/services/outbox-queue.service.ts
import { Injectable, OnModuleInit } from "@nestjs/common";
import { InjectQueue } from "@nestjs/bull";
import { Queue } from "bull";
import { Cron, CronExpression } from "@nestjs/schedule";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection, ClientSession } from "mongoose";
import { OutboxMessageDAO } from "../daos/outbox-message.dao";
import {
  OutboxMessageType,
  OutboxMessageStatus,
} from "../model/outbox-message.schema";
import { LoggerService } from "../../logger/services/logger.service";
import { UserContext } from "../../contexts/user.context";
import { DistributedLockService } from "../../service/distributed-lock.service";
import { TransactionContext } from "../../contexts/transaction.context";

@Injectable()
export class OutboxQueueService implements OnModuleInit {
  private isProcessing = false;
  private logger: any;

  constructor(
    @InjectQueue("email-processor") private emailQueue: Queue,
    @InjectQueue("s3-upload-processor") private s3Queue: Queue,
    @InjectQueue("rabbitmq-processor") private rabbitMqQueue: Queue,
    @InjectQueue("bull-task-processor") private bullTaskQueue: Queue,
    @InjectConnection() private readonly connection: Connection,
    private readonly outboxMessageDAO: OutboxMessageDAO,
    private readonly distributedLockService: DistributedLockService,
    loggerService: LoggerService
  ) {
    this.logger = loggerService.forContext("OutboxQueueService");
  }

  async onModuleInit() {
    // Nothing specific to do on init
  }

  // Helper to run with system user context
  private async withSystemContext(fn: () => Promise<any>) {
    // Create a system user context for background operations
    const systemContext = {
      userId: "system",
      roles: ["SYSTEM"],
      permissions: ["*"],
      isProductAdmin: true,
    };

    // Run with system context
    return await UserContext.getInstance().run(systemContext, fn);
  }

  // Select the appropriate queue based on message type
  private getQueueForMessageType(type: OutboxMessageType): Queue {
    switch (type) {
      case OutboxMessageType.EMAIL:
        return this.emailQueue;
      case OutboxMessageType.S3_UPLOAD:
        return this.s3Queue;
      case OutboxMessageType.RABBITMQ_MESSAGE:
        return this.rabbitMqQueue;
      case OutboxMessageType.BULL_TASK:
        return this.bullTaskQueue;
      default:
        throw new Error(`Unknown message type: ${type}`);
    }
  }

  /**
   * Phase 1 of the saga: Mark message as preparing in a transaction
   */
  private async lockMessageInTransaction(messageId: string): Promise<boolean> {
    const session = await this.connection.startSession();
    try {
      session.startTransaction();

      // Run in transaction context for proper session propagation
      await TransactionContext.getInstance().run(session, async () => {
        await this.outboxMessageDAO.update(messageId, {
          status: OutboxMessageStatus.PENDING, // Still PENDING but locked
          locked: true,
          lockExpiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minute lock
        });
      });

      await session.commitTransaction();
      this.logger.debug(`[Phase 1] Message ${messageId} locked successfully`);
      return true;
    } catch (error) {
      await session.abortTransaction();
      this.logger.error(`[Phase 1] Failed to lock message ${messageId}`, error);
      return false;
    } finally {
      await session.endSession();
    }
  }

  /**
   * Phase 2 of the saga: Add message to queue (non-transactional)
   */
  private async queueMessageInSystem(
    messageId: string,
    type: OutboxMessageType,
    priority: number = 0
  ): Promise<string | null> {
    try {
      const queue = this.getQueueForMessageType(type);

      const job = await queue.add(
        "process",
        {
          messageId,
        },
        {
          attempts: 1, // We handle retries at the outbox level
          removeOnComplete: true,
          removeOnFail: true,
          priority,
        }
      );

      const jobId = job.id.toString();
      this.logger.debug(
        `[Phase 2] Message ${messageId} queued with job ID ${jobId}`
      );
      return jobId;
    } catch (error) {
      this.logger.error(
        `[Phase 2] Failed to queue message ${messageId}`,
        error
      );
      return null;
    }
  }

  /**
   * Phase 3 of the saga: Update message with job ID and status in a transaction
   */
  private async updateMessageWithJobId(
    messageId: string,
    jobId: string
  ): Promise<boolean> {
    const session = await this.connection.startSession();
    try {
      session.startTransaction();

      await TransactionContext.getInstance().run(session, async () => {
        await this.outboxMessageDAO.update(messageId, {
          jobId,
          status: OutboxMessageStatus.PROCESSING,
        });
      });

      await session.commitTransaction();
      this.logger.debug(
        `[Phase 3] Message ${messageId} updated with job ID ${jobId}`
      );
      return true;
    } catch (error) {
      await session.abortTransaction();
      this.logger.error(
        `[Phase 3] Failed to update message ${messageId} with job ID`,
        error
      );
      return false;
    } finally {
      await session.endSession();
    }
  }

  /**
   * Compensating action: Unlock message if queueing fails
   */
  private async unlockMessage(messageId: string): Promise<boolean> {
    const session = await this.connection.startSession();
    try {
      session.startTransaction();

      await TransactionContext.getInstance().run(session, async () => {
        await this.outboxMessageDAO.update(messageId, {
          locked: false,
          lockExpiresAt: null,
        });
      });

      await session.commitTransaction();
      this.logger.debug(
        `[Compensating] Message ${messageId} unlocked after queueing failure`
      );
      return true;
    } catch (error) {
      await session.abortTransaction();
      this.logger.error(
        `[Compensating] Failed to unlock message ${messageId}`,
        error
      );
      return false;
    } finally {
      await session.endSession();
    }
  }

  /**
   * Compensating action: Try to remove job from queue if DB update fails
   */
  private async removeJobFromQueue(
    type: OutboxMessageType,
    jobId: string
  ): Promise<boolean> {
    try {
      const queue = this.getQueueForMessageType(type);
      await queue.removeJobs(jobId);
      this.logger.debug(
        `[Compensating] Removed job ${jobId} from queue after DB update failure`
      );
      return true;
    } catch (error) {
      this.logger.error(
        `[Compensating] Failed to remove job ${jobId} from queue`,
        error
      );
      return false;
    }
  }

  /**
   * Process a single outbox message using the saga pattern
   */
  private async processOutboxMessage(message: any): Promise<boolean> {
    this.logger.debug(
      `Starting saga for message ${message.id} of type ${message.type}`
    );

    // Phase 1: Lock the message
    const lockSuccess = await this.lockMessageInTransaction(message.id);
    if (!lockSuccess) {
      return false;
    }

    // Phase 2: Queue the message
    const jobId = await this.queueMessageInSystem(
      message.id,
      message.type,
      message.priority
    );
    if (!jobId) {
      // Compensating action for Phase 1
      await this.unlockMessage(message.id);
      return false;
    }

    // Phase 3: Update message with job ID
    const updateSuccess = await this.updateMessageWithJobId(message.id, jobId);
    if (!updateSuccess) {
      // Compensating action for Phase 2
      await this.removeJobFromQueue(message.type, jobId);
      // Compensating action for Phase 1
      await this.unlockMessage(message.id);
      return false;
    }

    this.logger.debug(`Completed saga for message ${message.id} successfully`);
    return true;
  }

  // Public method to trigger immediate processing
  async triggerProcessing(): Promise<number> {
    return await this.queuePendingMessages();
  }

  // Main processing method
  @Cron(CronExpression.EVERY_5_SECONDS)
  async queuePendingMessages(): Promise<number> {
    // Prevent concurrent processing
    if (this.isProcessing) {
      return 0;
    }

    // Use system context for this background operation
    return await this.withSystemContext(async () => {
      // Quick check if there are any messages to process
      const hasPending = await this.outboxMessageDAO.hasPendingMessages();
      if (!hasPending) {
        return 0;
      }

      // Try to acquire a distributed lock
      const lockAcquired = await this.distributedLockService.acquire(
        "outbox-processor",
        30000
      );
      if (!lockAcquired) {
        return 0; // Another instance is processing
      }

      try {
        this.isProcessing = true;

        // Find pending messages
        const messages = await this.outboxMessageDAO.findPendingMessages(50);
        if (messages.length === 0) {
          return 0;
        }

        this.logger.info(`Processing ${messages.length} outbox messages`);

        let queuedCount = 0;
        // Process each message individually to isolate failures
        for (const message of messages) {
          try {
            const success = await this.processOutboxMessage(message);
            if (success) {
              queuedCount++;
            }
          } catch (error) {
            this.logger.error(`Failed to process message ${message.id}`, error);
          }
        }

        this.logger.info(`Successfully queued ${queuedCount} outbox messages`);
        return queuedCount;
      } finally {
        this.isProcessing = false;
        await this.distributedLockService.release("outbox-processor");
      }
    });
  }

  // Release stale locks
  @Cron(CronExpression.EVERY_MINUTE)
  async releaseStaleOutboxLocks() {
    await this.withSystemContext(async () => {
      try {
        const count = await this.outboxMessageDAO.releaseStaleLocks();
        if (count > 0) {
          this.logger.info(
            `Released ${count} stale locks from outbox messages`
          );
        }
      } catch (error) {
        this.logger.error("Error releasing stale locks", error);
      }
    });
  }

  // Monitor for stuck jobs
  @Cron(CronExpression.EVERY_30_MINUTES)
  async checkStuckJobs() {
    await this.withSystemContext(async () => {
      try {
        const stuckJobs = await this.outboxMessageDAO.findStuckJobs();
        if (stuckJobs.length > 0) {
          this.logger.warn(`Found ${stuckJobs.length} stuck jobs`);

          // Reset stuck jobs
          for (const job of stuckJobs) {
            await this.outboxMessageDAO.markAsFailed(
              job.id,
              "Job stuck in processing state"
            );
          }
        }
      } catch (error) {
        this.logger.error("Error checking for stuck jobs", error);
      }
    });
  }
}
