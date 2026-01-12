import { AxiosInstance } from "axios";
import { NewProject } from "../redux/createNewProjectSlice";
import { device } from "../redux/projectManagementSlice";
import { EvidenceType } from "../features/AuditProjectFlow/phases/Assessment/components/useEvidenceUpload";


export interface cdeDocument {
  fileName: string;
  fileType: FileType;
  folderName: string;
  s3Path: string;
  status: string;
  uploadedAt: Date;
  uploadedBy: string;
  cdeType?: CdeType;
  tags?: string[];
}

export interface scopeDocument{
  id: string;
  project_name: string;
  qsa_name: string;
  scope_document: string;
}

export interface userResponseDto {
  choiceValue: string[];
  questionId: string;
  projectId: string;
  
}
interface GenerateDocumentPayload {
  projectId: string;
  fileNames: string[];
  // Add other expected payload properties
}
export enum CdeType {
  ASSET_INVENTORY = 'assetInventory',
  DATA_FLOW = 'dataFlow',
  NETWORK_DIAGRAM = 'networkDiagram',
}

export enum FileType {
  EVIDENCE = 'evidence',
  DOCUMENT = 'document',
}

// src/shared/interfaces/agent-message.interface.ts
export type AgentSpeaker = "assistant" | "user" | "system";
export type AgentMessageType = "question" | "chat" | "system";

export interface AgentMessage {
  speaker: AgentSpeaker;
  text: string;
  type: AgentMessageType;
  // optional metadata
  timestamp?: string; 
}

export const getProjects = async (
  axiosInstance: AxiosInstance,
  page?: number,
  limit?: number,
  projectStatus?: string,
  projectStage?: string,
  ongoingProjects?: string,
  qsa?: string,
  search?:string,
  sort?: Record<string, 1 | -1 | "asc" | "desc"> | null
) => {
  const params: Record<string, unknown> = {};
  if (page) params.page = page;
  if (limit) params.limit = limit;
  if (projectStatus) params.projectStatus = projectStatus;
  if (projectStage) params.projectStage = projectStage;
  if (ongoingProjects) params.ongoingProjects = ongoingProjects;
  if (qsa) params.qsa = qsa;
  if(search) params.projectName = search;
  if(sort) params.sort = JSON.stringify(sort);
  try {
    const response = await axiosInstance.get("/api/project/all-project", {
      withCredentials: true,
      params,
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching project:", error);
    throw error;
  }
};

export const addProjects = async (
  axiosInstance: AxiosInstance,
  project: NewProject
) => {
  try {
    const response = await axiosInstance.post(
      "/api/project/createproject",
      project,
      { withCredentials: true }
    );
    return response;
  } catch (error) {
    console.error("Error creating project:", error);
    throw error;
  }
};

export const fetchProjectsOfLoginUser = async (
  axiosInstance: AxiosInstance,
  userId: string | undefined,
  role: string[] | undefined,
  page?: number,
  limit?: number,
  projectStatus?: string,
  OngoingProjects?: string,
  currentAuditStage?: string,
  search?:string,
  sort?:object
) => {
  const params: Record<string, unknown> = {};
  if (page) params.page = page;
  if (limit) params.limit = limit;
  if (projectStatus) params.projectStatus = projectStatus;
  if (OngoingProjects) params.ongoingProjects = OngoingProjects;
  if (search) params.projectName = search;
  if (currentAuditStage) params.currentAuditStage = currentAuditStage;
  if(sort) params.sort = JSON.stringify(sort);
  try {
    const response = await axiosInstance.get(
      `/api/project/my-projects/${userId}/${(role ?? [])[0]}`,
      { withCredentials: true, params}
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching projects:", error);
    throw error;
  }
};

export const deleteProjects = async (
  axiosInstance: AxiosInstance,
  projectId: string
) => {
  try {
    const response = await axiosInstance.delete(
      `/api/project/deleteproject/${projectId}`,
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error("Error deleting project:", error);
    throw error;
  }
};

export const addDevice = async (
  axiosInstance: AxiosInstance,
  payload: device
) => {
  try {
    const response = await axiosInstance.post(
      `/api/assesment-task/create-assesment-task`,
      payload,
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error("Error adding device: ", error);
    throw error;
  }
};

export const deviceLookUp = async (axiosInstance: AxiosInstance) => {
  try {
    const response = await axiosInstance.get(
      "/api/lookup/lookupcategory/DeviceType",
      { withCredentials: true }
    );
    return response;
  } catch (error) {
    console.log("Error fetching devices", error);
    throw error;
  }
};
export const updateProject = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  updatedProjectData: Partial<NewProject>
) => {
  try {
    const response = await axiosInstance.patch(
      `/api/project/updateproject/${projectId}`,
      updatedProjectData,
      { withCredentials: true }
    );
    return response;
  } catch (error) {
    console.error("Error updating project:", error);
    throw error;
  }
};

export const scopingOnboardAEPOC = async (
  axiosInstance: AxiosInstance,
  projectId: string
) => {
  try {
    const response = await axiosInstance.post(
      `/api/project/scoping-onboard-aepoc/${projectId}`,
      {},
      { withCredentials: true }
    );
    return response;
  } catch (error) {
    console.error("Error updating project:", error);
    throw error;
  }
};

export const fetchAuditDevices = async (
  axiosInstance: AxiosInstance,
  projectId: string| undefined,
) => {
  try {
    const response = await axiosInstance.get(
      `/api/assesment-task/all-assesment-task/${projectId}`,
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching projects:", error);
    throw error;
  }
};
export const getProject = async (
  axiosInstance: AxiosInstance,
  projectId: string| undefined,
) => {
  try { 
    const response = await axiosInstance.get(
      `/api/project/project-leadership/${projectId}`,
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching projects:", error);
    throw error;
  }
};

export const getSignedUrlAPI = async (
  axiosInstance: AxiosInstance,
  fileName: string,
  fileType: string,
  projectId:string
) => {
  try {
    const response = await axiosInstance.get(
      `/api/S3/upload-url`,
      {
        params: {
          fileName,
          fileType,
          projectId
        },
        withCredentials: true,
      }
    );
    return response;
  } catch (error) {
    console.error("Error fetching signed URL", error);
    throw error;
  }
};

export const updateDceDocument = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  dceData: object 
) => {
  try {
    // POST request to update DCE document
    const response = await axiosInstance.post(
      `/api/project/dce-docs/${projectId}`,
      dceData, 
      {
        withCredentials: true,
      }
    );
    
    return response;
  } catch (error) {
    console.error("Error updating DCE document", error);
    throw error;
  }
};

export const getSignedUrlAPIForRead = async (
  axiosInstance: AxiosInstance,
  fileName: string,
  projectId: string
) => {
  try {
    const response = await axiosInstance.get(
      `/api/S3/download-url`,
      {
        params: {
          fileName,
          projectId,
        },
        withCredentials: true,
      }
    );
    return response;
  } catch (error) {
    console.error("Error fetching signed URL", error);
    throw error;
  }

};

export const deleteFile = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  s3PathToRemove: string,
) => {
  try {
    const response = await axiosInstance.delete(
      `/api/project/dce-docs/${projectId}`,
      {
        withCredentials: true,
        data: {
          s3Path: s3PathToRemove,
        },
      }
    );
    return response;
  } catch (error) {
    console.error("Error deleting file", error);
    throw error;
  }
};



export const storeUserResponse = async (
  Role: string,
  axiosInstance: AxiosInstance,
  userRespnseToStore: userResponseDto
) => {
  try {

    if(Role ==="AE Internal Assessor"){
      const response = await axiosInstance.patch(
        `/api/assesment-task/userresponse`,
        userRespnseToStore,
        { withCredentials: true }
      );
      console.log("response", response);
      return response.data;
    }else{
 const response = await axiosInstance.patch(
      `/api/project/userresponse`,
      userRespnseToStore,
      { withCredentials: true }
    );
    console.log("response", response);
    return response.data;
    }
   
  } catch (error) {
    console.error("Error storing user response:", error);
    throw error;
  }
}


export const submitTranscript = async (axiosInstance: AxiosInstance , ProjectId: string, transcript: object) => {

try {
  const response = await axiosInstance.post(
    `/api/project/submit-transcription/${ProjectId}`,
    transcript,
    { withCredentials: true }
  );
  console.log("response", response);
  return response.data;
} catch (error) {
  console.error("Error storing user response:", error);
  throw error;

}
}
export const submitTranscriptForAssessment = async (axiosInstance: AxiosInstance , assesmentId: string, transcript: object) => {

try {
  
  console.log("response called");
  const response = await axiosInstance.post(
    `/api/assesment-task/submit-transcription/${assesmentId}`,
    transcript,
    { withCredentials: true }
  );
  return response.data;
} catch (error) {
  console.error("Error storing user response:", error);
  throw error;

}
}

export const fetchProjectTranscript = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  questionnaireId: string
) => {
  try {
    const response = await axiosInstance.get(
      `/api/project/transcript/${projectId}/${questionnaireId}`,
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching project transcript:", error);
    throw error;
  }
};

export const fetchAssessmentTranscript = async (
  axiosInstance: AxiosInstance,
  assessmentId: string
) => {
  try {
    const response = await axiosInstance.get(
      `/api/assesment-task/transcript/${assessmentId}`,
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching assessment transcript:", error);
    throw error;
  }
};

export const fetchAssessorGaps = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  primaryAEStakeholderId: string,
  sort?: object
) => {
  try {
  
    const response = await axiosInstance.get(
      `/api/RocAssetControl/find-revise-Gaps/${projectId}/${primaryAEStakeholderId}`,
      {
        params: {
          sort: JSON.stringify(sort) 
        },
        withCredentials: true
      }
      
    );
 
    return response.data;
  } catch (error) {
    console.error("Error fetching audit tasks:", error);
   return error;
  } 
}
export const fetchAudittask = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  primaryAEStakeholderId: string,
  complianceType: string,
   search?: string,
   sort?: object
) => {
  try {
  console.log("primaryAEStakeholderId", sort);
    const response = await axiosInstance.get(
      `/api/assesment-task/assesment-task-AEStakeholder/${projectId}/${primaryAEStakeholderId}`,
      { 
        params: {
          complianceType: complianceType,
          search: search || "",
          sort: JSON.stringify(sort) 
        },
        withCredentials: true }
    );
 
    return response.data;
  } catch (error) {
    console.error("Error fetching audit tasks:", error);
   return error;
  } 
}

export const fetchAllAudittask = async (
  axiosInstance: AxiosInstance,
  projectId: string,
) => {
  try {
    const response = await axiosInstance.get(
      `/api/assesment-task/all-assesment-task-AEStakeholder/${projectId}`,
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching audit tasks:", error);
   return error;
  } 
}


export const gapEvidence = async (
  axiosInstance: AxiosInstance,
  assesmentId: string
)=>{
  try {

    const response = await axiosInstance.get(
      `/api/assesment-task/Gap-evidence/${assesmentId}`,
      { withCredentials: true }
    );
 
    return response.data;
  } catch (error) {
    console.error("Error fetching audit tasks:", error);
   return error;
  }
}
export const gapCDEDocument = async (
  axiosInstance: AxiosInstance,
  projectId: string
)=>{
  try {
   ;
    const response = await axiosInstance.get(
     `/api/project/skiped-documents/${projectId}`,
      { withCredentials: true }
    );
 
    return response.data;
  } catch (error) {
    console.error("Error fetching audit tasks:", error);
   return error;
  }
}
export const generateDocument = async (
  axiosInstance: AxiosInstance, 
  payload: GenerateDocumentPayload
) => {
  try {
    const response = await axiosInstance.post(
      `/api/project/gen-report`,
      payload,
      { 
        withCredentials: true,
        timeout: 300000, // 5 minutes timeout for long operations
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error generating document:", error);
    throw error;
  }
};


export const fetchCdeDocs = async (axiosInstance: AxiosInstance, projectId: string) => {
  const response = await axiosInstance.get(`/api/project/dce-docs/${projectId}`, { withCredentials: true });
  return response.data.data; 
};

export const deleteCdeDoc = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  s3Path: string
) => {
  const response = await axiosInstance.delete(
    `/api/project/dce-docs/${projectId}`,
    {
      data: { s3Path },
      withCredentials: true,
    }
  );

  return response.data;
};


export const fetchScopeDoc = async (axiosInstance: AxiosInstance, projectId: string) => {
  const response = await axiosInstance.get(`/api/project/scope-doc/${projectId}`, { withCredentials: true });
  return response.data; 
};

export const updateScopeDocStatus = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  scopeDocStatus: "pending" | "approved" | "rejected" | "draft"
) => {
  try {
    const response = await axiosInstance.patch(
      `/api/project/updateScopeDocStatus/${projectId}`,
      {scopeDocStatus: scopeDocStatus},
      { withCredentials: true }
    );
    return response.data;
  } catch (error) { 
    console.error("Error updating scope doc status:", error);
    throw error;
  }
}

export const publishRoc = async (
  axiosInstance: AxiosInstance,
  projectId: string
) => {
  try {
    const response = await axiosInstance.patch(
      `/api/project/publishRoc/${projectId}`,
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error("Error publishing ROC:", error);
    throw error;
  }
}

export const submitAssessmentResponse = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  assessmentId: string,
  selectedProjectStage: string
) => {
  try {
    const url = selectedProjectStage ==="assessment" ? `/api/assesment-task/Submit-response/${projectId}/${assessmentId}` : `/api/project/Submit-response/${projectId}`;
    const response = await axiosInstance.post(
      url,{},
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error("Error adding device: ", error);
    throw error;
  }
};

export const fetchProjectDevices = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  options?: { page?: number; limit?: number; search?: string; deviceType?: string; selectedCategory?: string;  department?: string, sort?: string, selectedQuestionnaire?:string; selectedReference?:string; selectedAssessor?:string; selectedDate?: string;  }
) => {
  try {
    const params: Record<string, unknown> = {};
    if (options) {
      if (options.page) params.page = options.page;
      if (options.limit) params.limit = options.limit;
      if (options.search) params.search = options.search;
      if (options.deviceType) params.deviceType = options.deviceType;
      if (options.selectedCategory) params.selectedCategory = options.selectedCategory;
      if(options.selectedQuestionnaire) params.selectedQuestionnaire = options.selectedQuestionnaire;
      if(options.selectedReference) params.selectedReference = options.selectedReference;
      if(options.selectedAssessor) params.selectedAssessor = options.selectedAssessor;
      if(options.selectedDate) params.selectedDate = options.selectedDate;
      if (options.department) params.department = options.department;
      if (options.sort) params.sort = options.sort;
    }
    const response = await axiosInstance.get(
      `/api/project/devices/${projectId}`,
      { withCredentials: true, params }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching project devices:", error);
    throw error;
  }
}

export const fetchDeviceFilterLookups = async (
  axiosInstance: AxiosInstance,
  projectId: string
) => {
  try {
    const response = await axiosInstance.get(
      `/api/project/device-filter/${projectId}`,
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching device filter lookups:", error);
    throw error;
  }
};

export const fetchProjectQuestionaire = async (
  axiosInstance: AxiosInstance,
  projectId: string
) => {
  try {
    const response = await axiosInstance.get(
      `/api/project/projectQuestionaire/${projectId}`,
      { withCredentials: true }
    );
 
    return response.data;
  } catch (error) {
    console.error("Error fetching audit tasks:", error);
   return error;
  } 
}
export const fetchProjectQuestionairesort = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  sort? : string
) => {
  try {
    const response = await axiosInstance.get(
      `/api/project/sortprojectQuestionaire/${projectId}`,
      {  params: sort ? { sort } : {},withCredentials: true }
    );
 
    return response.data;
  } catch (error) {
    console.error("Error fetching audit tasks:", error);
   return error;
  } 
}

export const getDeviceIdentification = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  options?: { page?: number; limit?: number; search?: string; deviceType?: string; department?: string }
) => {
  try {
    const params: Record<string, unknown> = {};
    if (options) {
      if (options.page) params.page = options.page;
      if (options.limit) params.limit = options.limit;
      if (options.search) params.search = options.search;
      if (options.deviceType) params.deviceType = options.deviceType;
      if (options.department) params.department = options.department;
    }
    const response = await axiosInstance.get(
      `/api/project/${projectId}/devices`,
      { withCredentials: true, params }
     
    );
    return response.data;
  } catch (error) {
    console.error("Error adding device: ", error);
    throw error;
  }
};

export const getAEProjects = async (
  axiosInstance: AxiosInstance,
  projectId: string
) => {
  try {
    const response = await axiosInstance.get(
      `/api/project/${projectId}/AE`,
      { withCredentials: true }
     
    );
    return response.data;
  } catch (error) {
    console.error("Error adding device: ", error);
    throw error;
  }
};

export const getAssessmentSignedUploadUrl = async (
  axiosInstance: AxiosInstance,
  fileName: string,
  fileType: string
) => {
  try {
    const response = await axiosInstance.get(
      `/api/S3/assessment-upload-url`,
      {
        params: {
          fileName,
          fileType,
        },
        withCredentials: true,
      }
    );
    return response;
  } catch (error) {
    console.error("Error fetching signed URL", error);
    throw error;
  }
};

export const getSignedUrlAssessment = async (
  axiosInstance: AxiosInstance,
  fileName: string
) => {
  try {
    const response = await axiosInstance.get(
      `/api/S3/download-url-assessment`,
      {
        params: {
          fileName
        },
        withCredentials: true,
      }
    );
    return response;
  } catch (error) {
    console.error("Error fetching signed URL", error);
    throw error;
  }
};

export const uploadNewEvidence = async(
    axiosInstance: AxiosInstance,
    controlNo: string,
    deviceRef: string,
    data: EvidenceType[]
) => {
  console.log("data", data,controlNo,deviceRef);
  try {
      const response = await axiosInstance.patch(
          `/api/RocAssetControl/evidenceresponse/${controlNo}/${deviceRef}`,
          data,
          { withCredentials: true }
      );
      return response.data;
  } catch (error) {
      console.error('Error updating client:', error);
      throw error;
  }
};
export const uploadReviseEvidence = async(
    axiosInstance: AxiosInstance,
    controlNo: string,
    deviceRef: string,
    gapId: string,
    data: EvidenceType[]
) => {
  console.log("data", data,controlNo,deviceRef);
  try {
      const response = await axiosInstance.patch(
          `/api/RocAssetControl/evidencerevised/${controlNo}/${deviceRef}/${gapId}`,
          data,
          { withCredentials: true }
      );
      return response.data;
  } catch (error) {
      console.error('Error updating client:', error);
      throw error;
  }
};

export const getNewEvidence = async(
  axiosInstance: AxiosInstance,
  controlNo: string,
  deviceRef: string
) => {
try {
    const response = await axiosInstance.get(
        `/api/RocAssetControl/assessmntevidences/${controlNo}/${deviceRef}`,
        { withCredentials: true }
    );
    return response.data;
} catch (error) {
    console.error('Error updating client:', error);
    throw error;
}
};

export const getOldEvidence = async(
  axiosInstance: AxiosInstance,
  controlNo: string,
  deviceRef: string,
) => {
try {
    const response = await axiosInstance.get(
        `/api/RocAssetControl/assessmntevidences-old/${controlNo}/${deviceRef}`,
        { withCredentials: true }
    );
    return response.data;
} catch (error) {
    console.error('Error updating client:', error);
    throw error;
}
};

export const getAllAssestEvidences = async(
  axiosInstance: AxiosInstance,
  title: string,
  device:string
) => {
try {
    const response = await axiosInstance.get(
        `api/RocAssetControl/assessmntevidencesall/${
          title
        }/${device}`,
        { withCredentials: true }
    );
    return response.data;
} catch (error) {
    console.error('Error updating client:', error);
    throw error;
}
};

export const getAllControlEvidences = async(
  axiosInstance: AxiosInstance,
  projectId: string,
  title: string
) => {
try {
    const response = await axiosInstance.get(
        `api/RocAssetControl/assessmnt-control-evidences/${projectId}/${
          title
        }`,
        { withCredentials: true }
    );
    return response.data;
} catch (error) {
    console.error('Error updating client:', error);
    throw error;
}
};

export const deleteDeviceFromProject = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  deviceRefName: string
) => {
  try {
    const response = await axiosInstance.delete(
      `/api/project/${projectId}/device/${deviceRefName}`,
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error("Error deleting device:", error);
    throw error;
  }
};

export const sendAssessmentTaskEmails = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  sendType: 'latest' | 'all',
  stakeholderEmails: string[]
) => {
  try {
    const response = await axiosInstance.post(
      `/api/assesment-task/send-emails/${projectId}`,
      { sendType, stakeholderEmails },
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error("Error sending assessment task emails:", error);
    throw error;
  }


};

export const getEvidenceTracker = async (
  axiosInstance: AxiosInstance,
  projectId: string,
) => {
  try {
    const response = await axiosInstance.get(
      `/api/assesment-task/evidenceTracker/${projectId}`,
      { withCredentials: true }
    );
    
    return response.data;
  } catch (error) {
    console.error("Error fetching evidence tracker data:", error);
    throw error;
  }
};

export const deleteAEInternalAssessor = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  email: string
) => {
  try {
    const response = await axiosInstance.delete(
      `/api/project/${projectId}/ae-internal/${email}`,
      { withCredentials: true }
    );

    return response.data;
  } catch (error) {
    console.error("Error deleting AE Internal Assessor:", error);
    throw error;
  }

};

export const getAssignedTasks = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  sort?:  Record<string, 1 | -1 | "asc" | "desc"> | null | undefined,
  search?:string,
  page = 1,
  limit = 5
) => {
  const response = await axiosInstance.get(
    `/api/assesment-task/get-assigned-tasks/${projectId}`,
    {
      params: {
        ...(sort ? { sort: JSON.stringify(sort) } : {}),
        search: search || "",
        page,
        limit,
      },
      withCredentials: true,
    }
  );

  return response.data;
};
export const getgapsForAEPoc = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  sort?:  Record<string, 1 | -1 | "asc" | "desc"> | null | undefined,
  search?:string,
  page = 1,
  limit = 5
) => {
  const response = await axiosInstance.get(
    `/api/RocAssetControl/get-assessor-gaps-aepoc/${projectId}`,
    {
      params: {
        ...(sort ? { sort: JSON.stringify(sort) } : {}),
        search: search || "",
        page,
        limit,
      },
      withCredentials: true,
    }
  );

  return response.data;
};


export const updateProjectStage = async (
  axiosInstance: AxiosInstance,
  projectId: string,
  stage: string
) => {
  try {
    const response = await axiosInstance.patch(
      `/api/project/project-stage-change/${projectId}`,
      { stage },
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error("Error updating project stage:", error);
    throw error;
  }
};