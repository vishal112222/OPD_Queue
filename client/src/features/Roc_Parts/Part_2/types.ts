// types.ts

export interface TestingProcedure {
  id: string;
  description: string;
  reportingInstructions?: ReportingInstruction[];
}

export interface ReportingInstruction {
  id: string;
  description: string;
  evidenceReference?: string;
  evidenceReferences?: string[];
}

export interface AssessmentEvidenceRow {
  AEvidenceRefNo: string;
  ATitle_Evidence: string;
  ATopicsCovered: string;
  ASampleSetRefNo: string;
}

// Structure-only control
export interface ControlStructure {
  id: number;
  title: string;
  desc?:string;
  assessmentDesc?: string; 
  requirements?: string[];
  testingProcedures?: TestingProcedure[];
}

export interface SubRequirement {
  subReqId: string;
  subReqTitle: string;
  controls: ControlStructure[];
}

export interface Requirement {
  reqId: string;
  reqTitle: string;
  subReqs: SubRequirement[];
}

export interface PCIDSSStructure {
  requirements: Requirement[];
}

export interface assessorResponse{
  id: number;
  evidenceCategory: 'document' | 'interview' | 'others';
  refName: string;
  reportingInstructionId?: string;
}
// Answers-only control
export interface ControlAnswer {
  title: string;
  assessmentFinding: 'inPlace' | 'notApplicable' | 'notTested' | 'notInPlace';
  compensatingControl: boolean;
  customizedApproach: boolean;
  assessmentFindingDesc: string;
  assessorResponse: assessorResponse[];
}

export interface PCIDSSAnswers {
  findings: ControlAnswer[];
}

// Merged version (for rendering)
export type MergedControl = ControlStructure & ControlAnswer;

export interface MergedSubRequirement {
  subReqId: number;
  subReqTitle: string;
  subReqDesc?: string;
  controls: MergedControl[];
}

export interface MergedRequirement {
  reqId: number;
  reqTitle: string;
  reqDesc?: string;
  subReq: MergedSubRequirement[];
  control: ControlStructure;
}

export interface MergedPCIDSSData {
  requirements: MergedRequirement[];
}
