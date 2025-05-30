import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsArray,
} from 'class-validator';
import { BaseDTO } from 'src/core/dto/base-dto';

export class RocDTO extends BaseDTO {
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
  primaryAEStakeholder: string;
}
