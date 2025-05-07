import { IsArray, IsNotEmpty, IsObject, IsOptional, IsString } from "class-validator";
import { BaseDTO } from "src/core/dto/base-dto";
import { QuestionnaireDto } from "src/modules/questionaire/dto/questionnaire.dto";
import { UserDTO } from "src/modules/user/dtos/User.dto";

export class AuditDTO extends BaseDTO{
  @IsString()
  @IsNotEmpty()
  deviceRefName: string;

  @IsString()
  @IsNotEmpty()
  deviceType: string;

  @IsString()
  questionnaireId: string;

  @IsString()
  @IsNotEmpty()
  department: string;

  @IsString()
  @IsOptional()
  primaryAEStakeholder?: string;
  
  @IsString()
  ipAddress: string;

  @IsObject()
  @IsOptional()
  questionair?: object;

  @IsString()
  @IsNotEmpty()
  projectId: string;
}
