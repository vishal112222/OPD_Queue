import { IsNotEmpty, IsOptional, IsString } from "class-validator";
import { BaseDTO } from "src/core/dto/base-dto";

// Enums for validation
export enum AssessmentFindingEnum {
  NOT_APPLICABLE = 'notApplicable',
  IN_PLACE = 'inPlace',
  NOT_IN_PLACE = 'notInPlace'
}

// Base response DTO
export class AppendixResponseDto extends BaseDTO {
  @IsString()
  @IsNotEmpty()
  id: string;

  @IsString()
  @IsOptional()
  appendixType?: string;

  @IsString()
  @IsNotEmpty()
  projectId: string;

  @IsString()
  @IsNotEmpty()
  createdAt: string;

  @IsString()
  @IsNotEmpty()
  updatedAt: string;
}