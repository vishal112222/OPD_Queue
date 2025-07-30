import {
  IsString,
  IsNotEmpty,
  IsArray,
  IsOptional,
  IsEnum,
} from 'class-validator';
import { BaseDTO } from 'src/core/dto/base-dto';
import { EvidenceDto } from 'src/modules/assessmentTask/dtos/assessmentTask.dto';
import { EvidenceReference } from '../model/rocAssetControlQstn.model';

export class RocAssetControlQstnDTO extends BaseDTO {
  @IsString()
  @IsNotEmpty()
  projectId: string;

  @IsString()
  @IsNotEmpty()
  controlNo: string;

  @IsString()
  @IsNotEmpty()
  deviceRef: string;

  @IsString()
  @IsNotEmpty()
  qstnID: string;

  @IsString()
  @IsNotEmpty()
  qstnDesc: string;

  @IsString()
  @IsNotEmpty()
  response: string

  @IsArray()
  @IsNotEmpty()
  evidences: EvidenceDto[]

  @IsOptional()
  @IsEnum(EvidenceReference)
  evidenceReference?: EvidenceReference;
}
