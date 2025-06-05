import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { BaseDTO } from 'src/core/dto/base-dto';
import { Type } from 'class-transformer';

export class IdentifiedGapDTO {
  @IsString()
  @IsNotEmpty()
  gapDesc: string;

  @IsString()
  @IsNotEmpty()
  status: string;
}

export class RocAssetControlDTO extends BaseDTO {
  @IsString()
  @IsNotEmpty()
  projectId: string;

  @IsString()
  @IsNotEmpty()
  reqNo: string;

  @IsString()
  @IsNotEmpty()
  subReqNo: string;

  @IsString()
  @IsNotEmpty()
  controlNo: string;

  @IsString()
  @IsNotEmpty()
  AEInternalAssessor: string;

  @IsString()
  @IsNotEmpty()
  deviceType: string;

  @IsString()
  @IsNotEmpty()
  deviceRef: string;

  @IsString()
  @IsNotEmpty()
  qstnrID: string;

  @IsString()
  @IsNotEmpty()
  qstnrName: string;

  @IsString()
  @IsNotEmpty()
  qstnrDesc: string;

  @IsString()
  @IsNotEmpty()
  deviceRefFinding: string

  @IsString()
  @IsNotEmpty()
  AIResponseSummary: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => IdentifiedGapDTO)
  @IsOptional()
  identifiedGaps?: IdentifiedGapDTO[];

  @IsString()
  @IsOptional()
  assessmentId?: string;
}
