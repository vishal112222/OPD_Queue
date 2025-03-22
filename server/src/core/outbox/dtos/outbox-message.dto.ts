import { IsEnum, IsNotEmpty, IsOptional, IsObject, IsNumber, IsBoolean, IsDate, IsString } from 'class-validator';
import { BaseDTO } from 'src/core/dto/base-dto';
import { OutboxMessageStatus, OutboxMessageType } from '../model/outbox-message.schema';


export class OutboxMessageDTO extends BaseDTO {
  @IsNotEmpty()
  @IsEnum(OutboxMessageType)
  type: OutboxMessageType;

  @IsNotEmpty()
  @IsObject()
  payload: Record<string, any>;

  @IsNotEmpty()
  @IsEnum(OutboxMessageStatus)
  status: OutboxMessageStatus;

  @IsOptional()
  @IsObject()
  result?: Record<string, any>;

  @IsOptional()
  @IsString()
  error?: string;

  @IsOptional()
  @IsNumber()
  attempts: number;

  @IsOptional()
  @IsNumber()
  maxAttempts: number;

  @IsOptional()
  @IsDate()
  nextAttemptAt?: Date;

  @IsOptional()
  @IsDate()
  processedAt?: Date;

  @IsOptional()
  @IsNumber()
  priority: number;

  @IsOptional()
  @IsBoolean()
  locked: boolean;

  @IsOptional()
  @IsDate()
  lockExpiresAt?: Date;

  @IsOptional()
  @IsString()
  correlationId?: string;
  
  @IsOptional()
  @IsString()
  jobId?: string;
  
  @IsOptional()
  @IsString()
  initiatingUserId?: string;
  
  @IsOptional()
  @IsObject()
  userContext?: {
    userId: string;
    roles: string[];
    permissions?: string[];
    isProductAdmin: boolean;
  };
}