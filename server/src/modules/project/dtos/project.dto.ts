import {
    IsString,
    IsDateString,
    IsArray,
    IsOptional,
    IsObject,
  } from "class-validator";
import { BaseDTO } from "src/core/dto/base-dto";
import { AuditEntity } from "./auditEntity.dto";
  
  export class ProjectDTO extends BaseDTO  {
  @IsOptional()
  @IsString()
  projectId?: string;

  @IsString()
  client: string;

  @IsString()
  description: string;

  @IsString()
  projectName: string;

  @IsOptional()
  @IsString()
  tenantId?: string;

  @IsString()
  QSA: string;

  @IsString()
  QA: string;

  @IsObject()
  auditEntity: AuditEntity

  @IsOptional()
  @IsString()
  currentAuditStage?: string;

  @IsOptional()
  @IsString()
  status?: string;

  @IsDateString()
  startDate: Date;

  @IsDateString()
  endDate: Date;

  @IsString()
  scopingQSTRNR: string;

  @IsOptional()
  clientInfo: object;

  @IsOptional()
  QAInfo: object;

  @IsOptional()
  QSAInfo: object;

  @IsObject()
  @IsOptional()
  scopingQSTRNRData?: object;
  }
  