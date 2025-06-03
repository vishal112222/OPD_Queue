import { IsNotEmpty, IsObject, IsOptional, IsString } from "class-validator";
import { BaseDTO } from "src/core/dto/base-dto";

export class AssessmentTaskDTO extends BaseDTO{
  @IsString()
  @IsNotEmpty()
  deviceRefName: string;

  @IsString()
  @IsNotEmpty()
  deviceType: string;

  @IsString()
  questionnaireId: string;

  @IsString()
  @IsOptional()
  department?: string;

  @IsString()
  @IsOptional()
  primaryAEStakeholder?: string;
  

  @IsString()
  @IsOptional()
  primaryAEStakeholderId?: string;
  
  @IsString()
  @IsOptional()
  ipAddress?: string;

  @IsObject()
  @IsOptional()
  questionair?: object;

  @IsString()
  @IsNotEmpty()
  projectId: string;
}
