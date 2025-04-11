import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BullModule } from '@nestjs/bull';
import { ScheduleModule } from '@nestjs/schedule';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { OutboxMessage, OutboxMessageSchema } from "./model/outbox-message.schema"
import { OutboxMessageDAO } from './daos/outbox-message.dao';
import { OutboxService } from './services/outbox.service';
import { OutboxQueueService } from './services/outbox-queue.service';
import { OutboxRecoveryService } from './services/outbox-recovery.service';
import { EmailProcessorService } from './processors/email-processor.service';
import { S3ProcessorService } from './processors/s3-processor.service';
import { BullTaskProcessorService } from './processors/bull-task-processor.service';
import { RabbitMQProcessorService } from './processors/rabbitmq-processor.service';
import { DistributedLockService } from '../service/distributed-lock.service';
import { LoggerModule } from '../logger/logger.module';
import { EmailModule } from '../../modules/email/mail.module';
// import { StorageModule } from '../storage/storage.module';
// import { MessagingModule } from '../messaging/messaging.module';
// import { QueueModule } from '../queue/queue.module';

@Module({
  imports: [
    // Register the OutboxMessage schema with Mongoose
    MongooseModule.forFeature([
      { name: OutboxMessage.name, schema: OutboxMessageSchema }
    ]),
    
    // Configure Bull queues for different message types
    BullModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        redis: {
          host: configService.get('REDIS_HOST', 'localhost'),
          port: configService.get<number>('REDIS_PORT', 6379),
          password: configService.get('REDIS_PASSWORD', ''),
          db: configService.get<number>('REDIS_DB', 0),
          // High availability settings
          //enableReadyCheck: true,
         // maxRetriesPerRequest: 3,
          connectTimeout: 10000,
          // TLS configuration if needed
          tls: configService.get('REDIS_USE_TLS') === 'true' ? {
            rejectUnauthorized: false
          } : undefined
        },
        defaultJobOptions: {
          removeOnComplete: true,
          removeOnFail: true,
        },
      }),
    }),
    
    // Register specific queue configurations
    BullModule.registerQueue(
      { 
        name: 'email-processor', 
        limiter: { max: 50, duration: 1000 }, // 50 emails per second
        defaultJobOptions: {
          attempts: 1,  // We handle retries at the outbox level
          removeOnComplete: true,
          removeOnFail: true,
        }
      },
      { 
        name: 's3-upload-processor', 
        limiter: { max: 10, duration: 1000 }, // 10 uploads per second
        defaultJobOptions: {
          attempts: 1,
          removeOnComplete: true,
          removeOnFail: true,
        }
      },
      { 
        name: 'rabbitmq-processor',
        defaultJobOptions: {
          attempts: 1,
          removeOnComplete: true,
          removeOnFail: true,
        }
      },
      { 
        name: 'bull-task-processor',
        defaultJobOptions: {
          attempts: 1,
          removeOnComplete: true,
          removeOnFail: true,
        }
      },
      {
        name: 'notification-processor',
        defaultJobOptions: {
          attempts: 1,
          removeOnComplete: true,
          removeOnFail: true,
        },
      },
      {
        name: 'ai-processor',
        defaultJobOptions: {
          attempts: 1,
          removeOnComplete: true,
          removeOnFail: true,
        },
      },
      {
        name: 'audit-log-processor',
        defaultJobOptions: {
          attempts: 1,
          removeOnComplete: true,
          removeOnFail: true,
        },
      },
    ),
    
    // Enable scheduled tasks
    ScheduleModule.forRoot(),
    
    // Import required modules
    LoggerModule,
    EmailModule,
    // StorageModule,
    // QueueModule,
    // MessagingModule
  ],
  
  // Register service providers
  providers: [
    OutboxMessageDAO,
    OutboxService,
    OutboxQueueService,
    OutboxRecoveryService,
    EmailProcessorService,
    S3ProcessorService,
    BullTaskProcessorService,
    RabbitMQProcessorService,
    DistributedLockService
  ],
  
  // Export services for use in other modules
  exports: [
    OutboxService,
    OutboxMessageDAO
  ]
})
export class OutboxModule {}