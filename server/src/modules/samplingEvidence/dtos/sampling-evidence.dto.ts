import { Type } from "class-transformer";
import {
  IsArray,
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from "class-validator";
import { BaseDTO } from "src/core/dto/base-dto";

export class SampleSetRowDto {
  @IsString()
  @IsOptional()
  TestedSampleSetRefNumber?: string;

  @IsString()
  @IsOptional()
  SampleTypeDescription?: string;

  @IsString()
  @IsOptional()
  SampleSetItemsList?: string;

  @IsString()
  @IsOptional()
  SelectionMethod?: string;

  @IsString()
  @IsOptional()
  TotalSampledCount?: string;

  @IsString()
  @IsOptional()
  TotalPopulationCount?: string;
}

export class DocumentEvidenceRowDto {
  @IsString()
  @IsOptional()
  DocumentReviewEvidenceReferenceNumber?: string;

  @IsString()
  @IsOptional()
  DocumentNameAndVersion?: string;

  @IsString()
  @IsOptional()
  DocumentPurposeDescription?: string;

  @IsString()
  @IsOptional()
  DocumentRevisionDate?: string;
}

export class InterviewEvidenceRowDto {
  @IsString()
  @IsOptional()
  InterviewEvidenceReferenceNumber?: string;

  @IsString()
  @IsOptional()
  InterviewEvidenceWorkpaperTitle?: string;

  @IsString()
  @IsOptional()
  InterviewTopicsDescription?: string;

  @IsString()
  @IsOptional()
  IntervieweeRoles?: string;
}

export class AssessmentEvidenceRowDto {
  @IsString()
  @IsOptional()
  AEvidenceRefNo?: string;

  @IsString()
  @IsOptional()
  ATitle_Evidence?: string;

  @IsString()
  @IsOptional()
  ATopicsCovered?: string;

  @IsString()
  @IsOptional()
  ASampleSetRefNo?: string;
}

export class SamplingEvidenceDTO extends BaseDTO {
  @IsString()
  @IsNotEmpty()
  projectId: string;

  // Evidence Retention fields
  @IsString()
  @IsOptional()
  EvidenceRepoDetails?: string;

  @IsString()
  @IsOptional()
  EvidenceRepoControlEntities?: string;

  @IsBoolean()
  @IsOptional()
  EvidenceRetention_3Years_Yes?: boolean;

  @IsBoolean()
  @IsOptional()
  EvidenceRetention_3Years_No?: boolean;

  @IsString()
  @IsOptional()
  EvidenceAttestingAssessor?: string;

  // Sampling fields
  @IsBoolean()
  @IsOptional()
  Sampling_Used_Yes?: boolean;

  @IsBoolean()
  @IsOptional()
  Sampling_Used_No?: boolean;

  @IsString()
  @IsOptional()
  Attesting_Assessor?: string;

  @IsString()
  @IsOptional()
  Sampling_Rationale_Desc?: string;

  @IsString()
  @IsOptional()
  Sampling_Method_justification?: string;

  @IsBoolean()
  @IsOptional()
  StandardSampleControls_Yes?: boolean;

  @IsBoolean()
  @IsOptional()
  StandardSampleControls_No?: boolean;

  @IsString()
  @IsOptional()
  StandardSample_Desc?: string;

  // Table data
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SampleSetRowDto)
  @IsOptional()
  sampleSets?: SampleSetRowDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DocumentEvidenceRowDto)
  @IsOptional()
  documentEvidence?: DocumentEvidenceRowDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InterviewEvidenceRowDto)
  @IsOptional()
  interviewEvidence?: InterviewEvidenceRowDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AssessmentEvidenceRowDto)
  @IsOptional()
  assessmentEvidence?: AssessmentEvidenceRowDto[];
}

