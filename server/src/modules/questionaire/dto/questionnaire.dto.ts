import { IsString, IsOptional, IsBoolean, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { QuestionType } from '../model/questionnaire.model';

class ChoiceDto {
  @IsString()
  value!: string;
}

export class QuestionDto {
  @IsString()
  type!: QuestionType;

  @IsString()
  text!: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ChoiceDto)
  choices!: ChoiceDto[];

  @IsBoolean()
  @IsOptional()
  isEditing?: boolean;

  @IsBoolean()
  @IsOptional()
  isDeleted?: boolean;
}

export class CreateQuestionnaireDto {
    @IsOptional()
  @IsString()
  id?: string; // Mapped from _id

  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  complianceType?: string;

  @IsOptional()
  @IsString()
  industrySize?: string;

  @IsOptional()
  @IsString()
  industryType?: string;

  @IsOptional()
  @IsString()
  phase?: string;

  @IsOptional()
  @IsString()
  appID?: string;

  @IsOptional()
  @IsBoolean()
  isDeleted?: boolean;

  @IsOptional()
  @IsString()
  tenantId?: string;

  @IsOptional()
  @IsString()
  createdBy?: string;

  @IsOptional()
  @IsString()
  updatedBy?: string;

  @IsOptional()
  @IsString()
  createDtTime?: string; // ISO string

  @IsOptional()
  @IsString()
  updateDtTime?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => QuestionDto)
  questions!: QuestionDto[];
  }

  export class AddQuestionsDto {
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => QuestionDto)
    questions!: QuestionDto[];
  }
