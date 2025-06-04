import {
  IsString,
  IsNotEmpty,
  IsEnum,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { BaseDTO } from 'src/core/dto/base-dto';
import { ControlAssessmentFinding, CustomizedEnum, ModeEnum } from '../model/Roc.model';

export class ValidationMethodDTO {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEnum(CustomizedEnum)
  customized: typeof CustomizedEnum[number];

  @IsString()
  @IsNotEmpty()
  customised_approach: string;

  @IsEnum(CustomizedEnum)
  define: typeof CustomizedEnum[number];

  @IsString()
  @IsNotEmpty()
  define_approach: string;
}

export class ModeOfAssessmentDTO {
  @IsEnum(ModeEnum)
  mode: typeof ModeEnum[number];

  @IsString()
  @IsNotEmpty()
  compensation: string;
}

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
  primaryAEStakeholder: string;

  @IsEnum(ControlAssessmentFinding)
  controlAssessmentFinding: ControlAssessmentFinding;

  @IsString()
  @IsNotEmpty()
  detailed_finding: string;

  @ValidateNested()
  @Type(() => ValidationMethodDTO)
  validationMethod: ValidationMethodDTO;

  @ValidateNested()
  @Type(() => ModeOfAssessmentDTO)
  modeOfAssessment: ModeOfAssessmentDTO;
}
