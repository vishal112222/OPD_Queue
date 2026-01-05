import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";
import { TenantBaseModel } from "src/core/model/base-model";

@Schema({ collection: "sampling-evidence" })
export class SamplingEvidence extends TenantBaseModel {
  @Prop({ required: true })
  public projectId: string;

  // Evidence Retention fields
  @Prop({ required: false })
  public EvidenceRepoDetails?: string;

  @Prop({ required: false })
  public EvidenceRepoControlEntities?: string;

  @Prop({ required: false, type: Boolean })
  public EvidenceRetention_3Years_Yes?: boolean;

  @Prop({ required: false, type: Boolean })
  public EvidenceRetention_3Years_No?: boolean;

  @Prop({ required: false })
  public EvidenceAttestingAssessor?: string;

  // Sampling fields
  @Prop({ required: false, type: Boolean })
  public Sampling_Used_Yes?: boolean;

  @Prop({ required: false, type: Boolean })
  public Sampling_Used_No?: boolean;

  @Prop({ required: false })
  public Attesting_Assessor?: string;

  @Prop({ required: false })
  public Sampling_Rationale_Desc?: string;

  @Prop({ required: false })
  public Sampling_Method_justification?: string;

  @Prop({ required: false, type: Boolean })
  public StandardSampleControls_Yes?: boolean;

  @Prop({ required: false, type: Boolean })
  public StandardSampleControls_No?: boolean;

  @Prop({ required: false })
  public StandardSample_Desc?: string;

  // Table data
  @Prop({ required: false, type: [Object] })
  public sampleSets?: Array<{
    TestedSampleSetRefNumber?: string;
    SampleTypeDescription?: string;
    SampleSetItemsList?: string;
    SelectionMethod?: string;
    TotalSampledCount?: string;
    TotalPopulationCount?: string;
  }>;

  @Prop({ required: false, type: [Object] })
  public documentEvidence?: Array<{
    DocumentReviewEvidenceReferenceNumber?: string;
    DocumentNameAndVersion?: string;
    DocumentPurposeDescription?: string;
    DocumentRevisionDate?: string;
  }>;

  @Prop({ required: false, type: [Object] })
  public interviewEvidence?: Array<{
    InterviewEvidenceReferenceNumber?: string;
    InterviewEvidenceWorkpaperTitle?: string;
    InterviewTopicsDescription?: string;
    IntervieweeRoles?: string;
  }>;

  @Prop({ required: false, type: [Object] })
  public assessmentEvidence?: Array<{
    AEvidenceRefNo?: string;
    ATitle_Evidence?: string;
    ATopicsCovered?: string;
    ASampleSetRefNo?: string;
  }>;
}

export type SamplingEvidenceDocument = SamplingEvidence & Document;
export const SamplingEvidenceSchema =
  SchemaFactory.createForClass(SamplingEvidence);

