import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { TenantDAO } from "src/core/dao/base-tenant.dao";
import { SamplingEvidence } from "../model/sampling-evidence.model";
import { SamplingEvidenceDTO } from "../dtos/sampling-evidence.dto";
import { ISamplingEvidenceDAO } from "./sampling-evidence-dao.interface";

@Injectable()
export class SamplingEvidenceDAO
  extends TenantDAO<SamplingEvidence, SamplingEvidenceDTO>
  implements ISamplingEvidenceDAO
{
  constructor(
    @InjectModel(SamplingEvidence.name)
    private readonly samplingEvidenceModel: Model<SamplingEvidence>
  ) {
    super(samplingEvidenceModel, SamplingEvidenceDTO);
  }

  async findByProjectId(projectId: string): Promise<SamplingEvidence | null> {
    return this.model.findOne({ projectId }).exec();
  }

  async findDTOByProjectId(projectId: string): Promise<SamplingEvidenceDTO | null> {
    const model = await this.model.findOne({ projectId }).exec();
    return this.modelToDTO(model);
  }

  async findAllByProjectId(projectId: string): Promise<SamplingEvidence[]> {
    return this.model.find({ projectId }).exec();
  }

  protected modelToDTO(
    model: SamplingEvidence | null
  ): SamplingEvidenceDTO | null {
    if (!model) return null;

    const dto = new SamplingEvidenceDTO();
    dto.id = model._id.toString();
    dto.projectId = model.projectId;
    dto.EvidenceRepoDetails = model.EvidenceRepoDetails;
    dto.EvidenceRepoControlEntities = model.EvidenceRepoControlEntities;
    dto.EvidenceRetention_3Years_Yes = model.EvidenceRetention_3Years_Yes;
    dto.EvidenceRetention_3Years_No = model.EvidenceRetention_3Years_No;
    dto.EvidenceAttestingAssessor = model.EvidenceAttestingAssessor;
    dto.Sampling_Used_Yes = model.Sampling_Used_Yes;
    dto.Sampling_Used_No = model.Sampling_Used_No;
    dto.Attesting_Assessor = model.Attesting_Assessor;
    dto.Sampling_Rationale_Desc = model.Sampling_Rationale_Desc;
    dto.Sampling_Method_justification = model.Sampling_Method_justification;
    dto.StandardSampleControls_Yes = model.StandardSampleControls_Yes;
    dto.StandardSampleControls_No = model.StandardSampleControls_No;
    dto.StandardSample_Desc = model.StandardSample_Desc;
    dto.sampleSets = model.sampleSets || [];
    dto.documentEvidence = model.documentEvidence || [];
    dto.interviewEvidence = model.interviewEvidence || [];
    dto.assessmentEvidence = model.assessmentEvidence || [];
    dto.createDtTime = model.createDtTime;
    dto.updateDtTime = model.updateDtTime;
    dto.createdBy = model.createdBy;

    return dto;
  }

  protected dtoToModel(
    dto: Partial<SamplingEvidenceDTO>
  ): Partial<SamplingEvidence> {
    if (!dto) return {};

    const model: Partial<SamplingEvidence> = {};
    if (dto.id !== undefined) model._id = new Types.ObjectId(dto.id);
    if (dto.projectId !== undefined) model.projectId = dto.projectId;
    if (dto.EvidenceRepoDetails !== undefined)
      model.EvidenceRepoDetails = dto.EvidenceRepoDetails;
    if (dto.EvidenceRepoControlEntities !== undefined)
      model.EvidenceRepoControlEntities = dto.EvidenceRepoControlEntities;
    if (dto.EvidenceRetention_3Years_Yes !== undefined)
      model.EvidenceRetention_3Years_Yes = dto.EvidenceRetention_3Years_Yes;
    if (dto.EvidenceRetention_3Years_No !== undefined)
      model.EvidenceRetention_3Years_No = dto.EvidenceRetention_3Years_No;
    if (dto.EvidenceAttestingAssessor !== undefined)
      model.EvidenceAttestingAssessor = dto.EvidenceAttestingAssessor;
    if (dto.Sampling_Used_Yes !== undefined)
      model.Sampling_Used_Yes = dto.Sampling_Used_Yes;
    if (dto.Sampling_Used_No !== undefined)
      model.Sampling_Used_No = dto.Sampling_Used_No;
    if (dto.Attesting_Assessor !== undefined)
      model.Attesting_Assessor = dto.Attesting_Assessor;
    if (dto.Sampling_Rationale_Desc !== undefined)
      model.Sampling_Rationale_Desc = dto.Sampling_Rationale_Desc;
    if (dto.Sampling_Method_justification !== undefined)
      model.Sampling_Method_justification = dto.Sampling_Method_justification;
    if (dto.StandardSampleControls_Yes !== undefined)
      model.StandardSampleControls_Yes = dto.StandardSampleControls_Yes;
    if (dto.StandardSampleControls_No !== undefined)
      model.StandardSampleControls_No = dto.StandardSampleControls_No;
    if (dto.StandardSample_Desc !== undefined)
      model.StandardSample_Desc = dto.StandardSample_Desc;
    if (dto.sampleSets !== undefined) model.sampleSets = dto.sampleSets;
    if (dto.documentEvidence !== undefined)
      model.documentEvidence = dto.documentEvidence;
    if (dto.interviewEvidence !== undefined)
      model.interviewEvidence = dto.interviewEvidence;
    if (dto.assessmentEvidence !== undefined)
      model.assessmentEvidence = dto.assessmentEvidence;

    return model;
  }

  protected isTenantEntity(): boolean {
    return true;
  }

  protected isSharedEntity(): boolean {
    return false;
  }

  protected isSystemEntity(): boolean {
    return false;
  }
}

