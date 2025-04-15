import { IsArray, IsNotEmpty, IsObject, IsOptional, IsString } from "class-validator";
import {  QuestionnaireDto } from "src/modules/questionaire/dto/questionnaire.dto";
import { UserDTO } from "src/modules/user/dtos/User.dto";

export class device {
  @IsString()
  @IsNotEmpty()
  deviceRefName: string;

  @IsString()
  @IsNotEmpty()
  deviceType: string;

  @IsObject()
  @IsOptional()
  questionnaire:  QuestionnaireDto;

  @IsString()
  @IsNotEmpty()
  department: string;

  @IsArray()
  @IsOptional()
  primaryAEStakeholder?: string[] | UserDTO[];
  
  @IsString()
  @IsOptional()
  ipAddress: string;
}
