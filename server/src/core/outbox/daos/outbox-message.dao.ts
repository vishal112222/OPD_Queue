import { ForbiddenException, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { OutboxMessageDTO } from "../dtos/outbox-message.dto";
import { QueryOptions } from "../../database/query-options.interface";
import { SharedDAO } from "src/core/dao/base-shared.dao";
import {
  OutboxMessage,
  OutboxMessageDocument,
  OutboxMessageStatus,
} from "../model/outbox-message.schema";
import { TenantDAO } from "src/core/dao/base-tenant.dao";

@Injectable()
export class OutboxMessageDAO extends TenantDAO<
  OutboxMessageDocument,
  OutboxMessageDTO
> {
  protected isTenantEntity(): boolean {
    return false;
  }
  protected isSharedEntity(): boolean {
    return true;
  }
  protected isSystemEntity(): boolean {
    return false;
  }
  constructor(
    @InjectModel(OutboxMessage.name)
    private outboxModel: Model<OutboxMessageDocument>
  ) {
    super(outboxModel);
  }

  protected modelToDTO(
    model: OutboxMessageDocument | null
  ): OutboxMessageDTO | null {
    if (!model) return null;

    const dto = new OutboxMessageDTO();
    dto.id = model._id.toString();
    dto.type = model.type;
    dto.payload = model.payload;
    dto.status = model.status;
    dto.result = model.result;
    dto.error = model.error;
    dto.attempts = model.attempts;
    dto.maxAttempts = model.maxAttempts;
    dto.nextAttemptAt = model.nextAttemptAt;
    dto.processedAt = model.processedAt;
    dto.priority = model.priority;
    dto.locked = model.locked;
    dto.lockExpiresAt = model.lockExpiresAt;
    dto.correlationId = model.correlationId;
    dto.jobId = model.jobId;
    dto.initiatingUserId = model.initiatingUserId;
    dto.userContext = model.userContext;
    dto.createDtTime = model.createDtTime;
    dto.updateDtTime = model.updateDtTime;
    dto.createdBy = model.createdBy;
    dto.updatedBy = model.updatedBy;

    return dto;
  }

  protected modelToDTOArray(
    models: OutboxMessageDocument[]
  ): OutboxMessageDTO[] {
    return models.map((model) => this.modelToDTO(model)!);
  }

  protected dtoToModel(
    dto: Partial<OutboxMessageDTO>
  ): Partial<OutboxMessageDocument> {
    if (!dto) return {};

    const model: Partial<OutboxMessageDocument> = {};

    if (dto.type !== undefined) model.type = dto.type;
    if (dto.payload !== undefined) model.payload = dto.payload;
    if (dto.status !== undefined) model.status = dto.status;
    if (dto.result !== undefined) model.result = dto.result;
    if (dto.error !== undefined) model.error = dto.error;
    if (dto.attempts !== undefined) model.attempts = dto.attempts;
    if (dto.maxAttempts !== undefined) model.maxAttempts = dto.maxAttempts;
    if (dto.nextAttemptAt !== undefined)
      model.nextAttemptAt = dto.nextAttemptAt;
    if (dto.processedAt !== undefined) model.processedAt = dto.processedAt;
    if (dto.priority !== undefined) model.priority = dto.priority;
    if (dto.locked !== undefined) model.locked = dto.locked;
    if (dto.lockExpiresAt !== undefined)
      model.lockExpiresAt = dto.lockExpiresAt;
    if (dto.correlationId !== undefined)
      model.correlationId = dto.correlationId;
    if (dto.jobId !== undefined) model.jobId = dto.jobId;
    if (dto.initiatingUserId !== undefined)
      model.initiatingUserId = dto.initiatingUserId;
    if (dto.userContext !== undefined) model.userContext = dto.userContext;

    return model;
  }

  // Specialized methods for outbox processing using BaseDAO methods
  async findPendingMessages(
    batchSize: number = 20
  ): Promise<OutboxMessageDTO[]> {
    // Efficient query with projection to find messages that need to be queued
    return await this.find(
      {
        status: OutboxMessageStatus.PENDING,
        jobId: null,
        locked: false, // Added to avoid processing locked messages
        nextAttemptAt: { $lte: new Date() },
      },
      {
        limit: batchSize,
        sort: { priority: -1, createDtTime: 1 },
        readPreference: "secondaryPreferred", // Read from secondary when possible
      }
    );
  }

  async findNextBatchToProcess(
    batchSize: number = 10
  ): Promise<OutboxMessageDTO[]> {
    return await this.find(
      {
        status: {
          $in: [OutboxMessageStatus.PENDING, OutboxMessageStatus.FAILED],
        },
        nextAttemptAt: { $lte: new Date() },
        locked: false,
        $expr: { $lt: ["$attempts", "$maxAttempts"] },
      },
      {
        limit: batchSize,
        sort: { priority: -1, createDtTime: 1 },
        readPreference: "secondaryPreferred", // Read from secondary when possible
      }
    );
  }

  async lockMessage(
    id: string,
    lockDurationMs: number = 60000
  ): Promise<boolean> {
    const now = new Date();
    const lockExpiresAt = new Date(now.getTime() + lockDurationMs);

    try {
      // Using update method from BaseDAO
      await this.update(id, {
        locked: true,
        lockExpiresAt,
        status: OutboxMessageStatus.PROCESSING,
      });
      return true;
    } catch (error) {
      // If update fails (e.g., document not found or already locked)
      return false;
    }
  }

  async markAsCompleted(
    id: string,
    result?: Record<string, any>
  ): Promise<void> {
    // Using update method from BaseDAO
    await this.update(id, {
      status: OutboxMessageStatus.COMPLETED,
      result,
      processedAt: new Date(),
      locked: false,
      lockExpiresAt: null,
    });
  }

  async markAsFailed(id: string, error: string): Promise<void> {
    const message = await this.findById(id);

    if (!message) {
      throw new Error(`Outbox message not found: ${id}`);
    }

    const attempts = (message.attempts || 0) + 1;
    const maxAttempts = message.maxAttempts || 5;

    // Calculate next retry time with exponential backoff
    let nextAttemptAt = null;
    if (attempts < maxAttempts) {
      const backoffMs = Math.min(
        1000 * Math.pow(2, attempts),
        24 * 60 * 60 * 1000
      ); // Max 24 hours
      nextAttemptAt = new Date(new Date().getTime() + backoffMs);
    }

    // Using update method from BaseDAO
    await this.update(id, {
      status:
        attempts >= maxAttempts
          ? OutboxMessageStatus.FAILED
          : OutboxMessageStatus.PENDING,
      error,
      nextAttemptAt,
      locked: false,
      lockExpiresAt: null,
      jobId: null, // Clear job ID to allow re-queuing
      attempts, // Increment attempts
    });
  }

  /**
   * Updates the job ID for an outbox message
   * This method no longer exists in the fixed implementation
   * as we use the standard update method with more parameters
   */
  async updateJobId(id: string, jobId: string): Promise<void> {
    // Using update method from BaseDAO
    await this.update(id, {
      jobId,
      status: OutboxMessageStatus.PROCESSING, // Now also updating status
    });
  }

  async releaseStaleLocks(
    maxLockAgeMs: number = 5 * 60 * 1000
  ): Promise<number> {
    const now = new Date();

    // For this bulk operation, we'll use direct model access
    // since BaseDAO doesn't have a bulk update method
    const result = await this.model
      .updateMany(
        {
          locked: true,
          lockExpiresAt: { $lt: now },
          status: OutboxMessageStatus.PROCESSING,
        },
        {
          $set: {
            locked: false,
            lockExpiresAt: null,
            status: OutboxMessageStatus.PENDING,
            jobId: null, // Clear job ID to allow re-queuing
            updatedBy: this.getCurrentUserId(),
            updateDtTime: now,
          },
        }
      )
      .exec();

    return result.modifiedCount;
  }

  async findStuckJobs(): Promise<OutboxMessageDTO[]> {
    const cutoffTime = new Date();
    cutoffTime.setMinutes(cutoffTime.getMinutes() - 30); // Jobs stuck for 30+ minutes

    // Using standard find method from BaseDAO
    return await this.find({
      status: OutboxMessageStatus.PROCESSING,
      updateDtTime: { $lt: cutoffTime },
      jobId: { $ne: null },
    });
  }

  /**
 * Efficient check if there are any pending messages
 */
async hasPendingMessages(): Promise<boolean> {
    const count = await this.count({
      status: OutboxMessageStatus.PENDING,
      jobId: null,
      locked: false, // Only count unlocked messages
      nextAttemptAt: { $lte: new Date() }
    });
    
    return count > 0;
  }
}
