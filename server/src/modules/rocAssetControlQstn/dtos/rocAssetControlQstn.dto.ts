import {
  IsString,
  IsNotEmpty,
  IsArray,
} from 'class-validator';
import { BaseDTO } from 'src/core/dto/base-dto';
import { Type } from 'class-transformer';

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
  evidences: string[]
}
