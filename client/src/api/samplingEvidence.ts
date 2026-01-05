import { AxiosInstance } from 'axios';

export interface SamplingEvidenceFormData {
  // Evidence Retention fields
  EvidenceRepoDetails?: string;
  EvidenceRepoControlEntities?: string;
  EvidenceRetention_3Years_Yes?: boolean;
  EvidenceRetention_3Years_No?: boolean;
  EvidenceAttestingAssessor?: string;
  
  // Sampling fields
  Sampling_Used_Yes?: boolean;
  Sampling_Used_No?: boolean;
  Attesting_Assessor?: string;
  Sampling_Rationale_Desc?: string;
  Sampling_Method_justification?: string;
  StandardSampleControls_Yes?: boolean;
  StandardSampleControls_No?: boolean;
  StandardSample_Desc?: string;
  
  // Table data
  sampleSets?: Array<{
    TestedSampleSetRefNumber?: string;
    SampleTypeDescription?: string;
    SampleSetItemsList?: string;
    SelectionMethod?: string;
    TotalSampledCount?: string;
    TotalPopulationCount?: string;
  }>;
  documentEvidence?: Array<{
    DocumentReviewEvidenceReferenceNumber?: string;
    DocumentNameAndVersion?: string;
    DocumentPurposeDescription?: string;
    DocumentRevisionDate?: string;
  }>;
  interviewEvidence?: Array<{
    InterviewEvidenceReferenceNumber?: string;
    InterviewEvidenceWorkpaperTitle?: string;
    InterviewTopicsDescription?: string;
    IntervieweeRoles?: string;
  }>;
  assessmentEvidence?: Array<{
    AEvidenceRefNo?: string;
    ATitle_Evidence?: string;
    ATopicsCovered?: string;
    ASampleSetRefNo?: string;
  }>;
}

export interface SamplingEvidencePayload extends SamplingEvidenceFormData {
  projectId: string;
}

export const upsertSamplingEvidence = async (
  data: SamplingEvidencePayload,
  axiosInstance: AxiosInstance
) => {
  try {
    const response = await axiosInstance.post(
      `/api/sampling-evidence/upsert`,
      data,
      { withCredentials: true }
    );
    return response;
  } catch (error) {
    console.error('Error saving sampling evidence:', error);
    throw error;
  }
};

export const getSamplingEvidenceByProjectId = async (
  projectId: string,
  axiosInstance: AxiosInstance
) => {
  try {
    const response = await axiosInstance.get(
      `/api/sampling-evidence/project/${projectId}`,
      { withCredentials: true }
    );
    return response;
  } catch (error) {
    console.error('Error fetching sampling evidence:', error);
    throw error;
  }
};

