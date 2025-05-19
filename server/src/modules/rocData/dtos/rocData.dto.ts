import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsArray,
} from 'class-validator';
import { BaseDTO } from 'src/core/dto/base-dto';
import { ControlFindingFieldType } from '../model/RocData.model';

export class RocDataDTO extends BaseDTO {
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
  stakeholder: string;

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
  qstnID: string;

  @IsString()
  @IsNotEmpty()
  qstnDesc: string;

  @IsString()
  @IsNotEmpty()
  response: string;

  @IsString()
  @IsNotEmpty()
  primaryAEStakeholder: string;

  @IsArray()
  @IsOptional()
  @IsString({ each: true })
  evidences?: string[];

  @IsString()
  @IsOptional()
  qstnFinding?: string;

  @IsOptional()
  controlFinding?: ControlFindingFieldType;
}
