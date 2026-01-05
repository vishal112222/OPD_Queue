import { SamplingEvidenceDTO } from "../dtos/sampling-evidence.dto";
import { SamplingEvidence } from "../model/sampling-evidence.model";

export interface ISamplingEvidenceDAO {
  findByProjectId(projectId: string): Promise<SamplingEvidence | null>;
  findDTOByProjectId(projectId: string): Promise<SamplingEvidenceDTO | null>;
  findAllByProjectId(projectId: string): Promise<SamplingEvidence[]>;
}

