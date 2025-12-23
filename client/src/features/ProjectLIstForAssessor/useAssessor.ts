import { useRef, useState, useEffect, useCallback, useMemo } from "react";
import { AppDispatch, RootState } from "../../redux/store";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  device,
  Project,
  scopingQSTRNR,
  setSelectedQSTNR,
  setSelectedTask,
  setComplianceTypeFilter,
  resetProjectFilters,
  setSearchFilter,
  setProjectStageFilter,
  selectPaginationState,
  fetchProjectById,
} from "../../redux/projectManagementSlice";
import {
  selectAssessmentId,
  selectedEvidences,
  setSelectedAssesmentId,
  setSelectedEvidences as setSelectedEvidencesAction,
} from "../../redux/assessmentSlice";
import {
  fetchAssessorGaps,
  fetchAudittask,
  getSignedUrlAPI,
  getSignedUrlAPIForRead,
  storeUserResponse,
  submitAssessmentResponse,
  updateDceDocument,
} from "../../api/project";

import useAxios from "../../api/useAxios";
import { uploadEvidence } from "../../api/digitalAvatar";
import {
  deleteEvidenceGap,
  fetchAssessorRevises,
  submitResolutionComment,
} from "../../api/AssetControl";
import { setSelectedProject } from "../../redux/projectViewSlice";
import { setReviseQstnObject } from "../../redux/GapsRemediationSlice";

import {
  getAssessmentSignedUploadUrl,
  getSignedUrlAssessment,
  uploadNewEvidence,
} from "../../api/project";
import { showSnackbar } from "../../redux/userManagementSlice";
import { EvidenceType } from "../AuditProjectFlow/phases/Assessment/components/useEvidenceUpload";
import { createDebounce } from "../../common/hooks/useDebouncedValue";
import { useQstnrAdmin } from "../QuestionnaireAdmin/QstnrAdmin/useQstnrAdmin";
import { getLookup } from "../../api/lookup";

// Interfaces
export interface Question {
  response: string;
  skipped: boolean;
  type: string;
  attempted: boolean;
  _id: string;
  text: string;
  subControl: string;
  url: string;
  name: string;
  evidenceReference?: string;
  testingProcedure?: string;
}

export interface UploadedFile {
  id: number;
  name: string;
  size: number;
  date: string;
}

// Evidence Resolution Types
export interface Evidence {
  name: string;
  type: string;
  url: string;
  questionId: string;
  evidenceCategory: string;
  refName: string;
}

export interface IdentifiedGap {
  gapId: string;
  gapTitle: string;
  _id: string;
  gapDesc: string;
  status: string;
  evidences?: Evidence[];
  oldEvidence?: Evidence[];
}

export interface ReviseQstnObject {
  controlNo?: string;
  matchedQuestions?: Question[];
  identifiedGaps?: IdentifiedGap[];
  deviceRef?: string;
}

export interface GapWithQuestion {
  gap: IdentifiedGap;
}

// Assessor Gaps Interfaces
export interface AssessorGapEvidence {
  name: string;
  type: string;
  url: string;
  questionId: string;
  evidenceNo: string;
}

export interface AssessorIdentifiedGap {
  gapDesc: string;
  status: string;
  oldEvidence: AssessorGapEvidence[];
  evidences: AssessorGapEvidence[];
}

export interface AssessorGap {
  id: string;
  _id: string;
  questionsCompleted: number;
  currentQuestionTracker: boolean;
  hasAllUserResponses: boolean;
  assessmentId: string;
  deviceType: string;
  deviceRef: string;
  projectId: string;
  qstnrId: string;
  identifiedGaps: AssessorIdentifiedGap[];
  evidences: AssessorGapEvidence[];
}

export interface EvidenceResolutionProps {
  gap: IdentifiedGap;
  onPreviewEvidence: (evidenceName: string) => Promise<void>;
  handleDownloadEvidence: (evidenceName: string) => Promise<void>;
  onSubmitResolution: (resolution: string) => Promise<void>;
  loginUserName: string;
  handleUpload: (file: File) => Promise<void>;
  reviseQstnObject: ReviseQstnObject;
}
const useAssessor = () => {
  const axiosInstance = useAxios();
   const [localSearchValueForAuditTask, setLocalSearchValueForAuditTask] = useState("");
  const [complianceType, setComplianceType] = useState("");
  const [selectProjectaudit, setSelectProjectaudit] = useState("");
  const [activeTab, setActiveTab] = useState("Current");
  const [currentTab, setCurrentTab] = useState("In Progress");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<
    Record<string, UploadedFile[]>
  >({});
  const [dragStates, setDragStates] = useState<Record<string, boolean>>({});
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);
  const userLogin = useSelector(
    (state: RootState) => state.login.user?.roles[0]
  );
  const selectedTask = useSelector(
    (state: RootState) => state.projectManagement.selectedTask
  );
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedImageName, setSelectedImageName] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const [reviseQstn, setReviseQstn] = useState<Question[]>([]);
  const [EvidenceUploaded, setEvidencesUploaded] = useState<Question[]>([]);
  const documents = useSelector(selectedEvidences);
  const selectedProject = useSelector(
    (state: RootState) => state.projectView.selectedProject
  );
  const sort = useSelector((state: RootState) => state.projectManagement.sort);
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();
  const assessmentId = useSelector(selectAssessmentId);
  const dispatch = useDispatch<AppDispatch>();
  const project =
    useSelector((state: RootState) => state.projectView.selectedProject) ||
    JSON.parse(localStorage.getItem("selectedProject") || "null");
  const { currentPage } = useSelector(selectPaginationState);
  const loginUser = useSelector((state: RootState) => state.login.user);
  const [auditTasks, setAuditTasks] = useState([]);
  const [assessorGaps, setAssessorGaps] = useState<AssessorGap[]>([]);
  const [filteredAssessorGaps, setFilteredAssessorGaps] = useState<
    AssessorGap[]
  >([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [deviceTypeFilter, setDeviceTypeFilter] = useState("");
  const [gapStatusFilter, setGapStatusFilter] = useState("");
  const { search, projectStage } = useSelector(
    (state: RootState) => state.projectManagement
  );
  const { complianceOptions, setComplianceOptions } = useQstnrAdmin();
  const [localSearchValue, setLocalSearchValue] = useState(search);
  const projects = useSelector(
    (state: RootState) => state.projectManagement.projects
  );
  const [gapsStatus, setGapsStatus] = useState([]); //setGapsStatus
 const [openModal, setOpenModal] = useState(false);
  const [SelectedQstnrItemforAvatar, setSelectedQstnrItemforAvatar] =
    useState<device | null>(null);
  const [projectStageOptions, setProjectStageOptions] = useState();
  const sortBy = useSelector((state: RootState) => state.projectManagement.sort);
  useEffect(() => {
    async function fetchDropdownData() {
      try {
        const categories = ["ComplianceType", "ProjectStage"];

        const responses = await Promise.all(
          categories.map((category) => getLookup(category, axiosInstance))
        );
        setComplianceOptions(responses[0]);
        setProjectStageOptions(responses[1]);
      } catch (error) {
        console.error("Error fetching lookup data:", error);
      }
    }
    fetchDropdownData();
  }, [axiosInstance]);

  useEffect(() => {
    dispatch(
      fetchProjectById({
        axiosInstance,
        userId: loginUser?.id as string,
        role: loginUser?.roles as string[],
        page: currentPage as number,
        currentAuditStage: projectStage,
        limit: 5,
        search,
      })
    );
  }, [
    dispatch,
    axiosInstance,
    loginUser?.id,
    loginUser?.roles,
    currentPage,
    search,
    complianceType,
    projectStage,
  ]);
  const handlesetProjectStageFilter = (
    event: React.ChangeEvent<{ value: unknown }>
  ) => {
    const newProjectStage = event.target.value as string;
    setSelectProjectaudit(newProjectStage);
    dispatch(setProjectStageFilter(newProjectStage));
  };
  const handleComplianceChange = (
    event: React.ChangeEvent<{ value: unknown }>
  ) => {
    const newComplianceType = event.target.value as string;
    setComplianceType(newComplianceType);
    // Dispatch compliance type filter to Redux
    dispatch(setComplianceTypeFilter(newComplianceType));
    // Trigger audit task with new compliance type
    auditTask();
  };
  const debouncedSearch = useCallback(
    createDebounce((...args: unknown[]) => {
      const value = args[0] as string;
      dispatch(setSearchFilter(value));
    }, 1000),
    [dispatch]
  );

  const handleSearchChangeAssessorHeader = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;
    setLocalSearchValue(value);
    debouncedSearch(value);
  };
  const handleClearAllFiltersAssessorHeader = () => {
    setLocalSearchValue("");
    handleClearFilters();
  };

  const handleClearFilters = () => {
    setComplianceType("");
    dispatch(resetProjectFilters());
    // Trigger audit task with cleared filters
    auditTask();
  };

  // Evidence Resolution
  const fileInputRef = useRef<HTMLInputElement>(null);
  const reviseQstnObject = useSelector(
    (state: RootState) => state.gapsRemediation.reviseQstnObject
  ) as ReviseQstnObject;
  const [resolution, setResolution] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  //end Evidence Resolution

  const handleQstnrChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    const newComplianceType = event.target.value as string;
    console.log("Selected compliance type:", newComplianceType);
    setComplianceType(newComplianceType);
    // Trigger audit task with new compliance type
    auditTask();
  };

  const handleViewQSTNR = (qstnr: device) => {
    dispatch(setSelectedTask(qstnr));
    dispatch(setSelectedQSTNR(qstnr.questionnaire as scopingQSTRNR));
    dispatch(setSelectedAssesmentId(qstnr._id ?? qstnr.id ?? ""));
    navigate("/landing/digital-avatar");
  };

  
  const handleSubmit = async () => {
    try {
      if (selectedProject?._id) {
        await submitAssessmentResponse(
          axiosInstance,
          selectedProject._id,
          assessmentId,
          selectedProject?.currentAuditStage as string
        );
        setSubmitted(true);
      }
    } catch (error) {
      console.error("Error updating password:", error);
    }
  };

  const auditTask = async (
  ) => {
    console.log("complianceType8888", complianceType);
    try {
      const response = await fetchAudittask(
        axiosInstance,
        project?.id as string,
        loginUser?.email as string,
        complianceType,
        search,
        sort || {},
      );

      console.log("Response from fetchAudittask:", response);

      setAuditTasks(response.items);
    } catch (error) {
      console.error("Error fetching audit tasks:", error);
      setAuditTasks([]);
    }
  };
  const AssessorGaps = async () => {
    const response = await fetchAssessorGaps(
      axiosInstance,
      project?.id as string,
      loginUser?.email as string,
      sortBy || {}
    );
    setAssessorGaps(response);
    setFilteredAssessorGaps(response);
  };

  // Filter assessor gaps based on search term and filters
  // const filterAssessorGaps = () => {
  //   let filtered = assessorGaps as AssessorGap[];

  //   // Filter by search term
  //   if (searchTerm.trim()) {
  //     filtered = filtered.filter((gap: AssessorGap) => {
  //       const deviceType = gap.deviceType?.toLowerCase() || "";
  //       const deviceRef = gap.deviceRef?.toLowerCase() || "";
  //       const assessmentId = gap.assessmentId?.toLowerCase() || "";

  //       return (
  //         deviceType.includes(searchTerm.toLowerCase()) ||
  //         deviceRef.includes(searchTerm.toLowerCase()) ||
  //         assessmentId.includes(searchTerm.toLowerCase())
  //       );
  //     });
  //   }

  //   // Filter by device type
  //   if (deviceTypeFilter) {
  //     filtered = filtered.filter(
  //       (gap: AssessorGap) =>
  //         gap.deviceType?.toLowerCase() === deviceTypeFilter.toLowerCase()
  //     );
  //   }

  //   // Filter by gap status
  //   if (gapStatusFilter) {
  //     filtered = filtered.filter((gap: AssessorGap) => {
  //       return gap.identifiedGaps?.some(
  //         (identifiedGap: AssessorIdentifiedGap) =>
  //           identifiedGap.status?.toLowerCase() ===
  //           gapStatusFilter.toLowerCase()
  //       );
  //     });
  //   }

  //   setFilteredAssessorGaps(filtered);
  // };

async function fetchAssessorGapsStatus() {
  const lookup = await getLookup("GapStatus", axiosInstance);

  // Extract values properly
  setGapsStatus(lookup.map((item: { label: string; value: string }) => item.value));

  console.log("Lookup result:", lookup);
}

  // Handle search term change
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
  };

  // Handle device type filter change
  const handleDeviceTypeChange = (value: string) => {
    setDeviceTypeFilter(value);
  };

  // Handle gap status filter change
  const handleGapStatusChange = (value: string) => {
    setGapStatusFilter(value);
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm("");
    setDeviceTypeFilter("");
    setGapStatusFilter("");
  };

  // Apply filters whenever search term or filters change
  // useEffect(() => {
  //   filterAssessorGaps();
  // }, [searchTerm, deviceTypeFilter, gapStatusFilter, assessorGaps]);

  const onFileUploadGaps = async (
    event: React.ChangeEvent<HTMLInputElement>,
    currentQuestionId: string
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const handleUpload = async (file: File) => {
        try {
          const response = await getSignedUrlAPI(
            axiosInstance,
            file.name,
            file.type,
            selectedProject?._id || ""
          );

          const signedUrl = response.data?.signedUrl;
          const uploadedUrl = response.data?.fileUrl;

          if (!signedUrl || !uploadedUrl) {
            throw new Error("Missing signed URL or file URL from response.");
          }

          const uploadResponse = await fetch(signedUrl, {
            method: "PUT",
            headers: { "Content-Type": file.type },
            body: file,
          });

          if (!uploadResponse.ok) {
            throw new Error(
              `Failed to upload file to S3: ${uploadResponse.statusText}`
            );
          }

          // Find the question to get its evidenceReference
          const currentQuestion = questions.find(
            (q) => q._id === currentQuestionId
          );
          const evidenceCategory =
            currentQuestion?.evidenceReference || "document";
          const testingProcedure = currentQuestion?.testingProcedure || "";

          const newEvidence = {
            name: file.name,
            type: file.type,
            url: uploadedUrl,
            questionId: currentQuestionId,
            evidenceCategory,
            testingProcedure,
          };
          if(selectedProject?.currentAuditStage === "assessment") {
            await uploadEvidence(
              axiosInstance,
              selectedTask?._id || "",
              newEvidence
            );
          }
          else{
            await updateDceDocument(
              axiosInstance,
              selectedProject?._id || "",
              newEvidence
            );
          }
       
         
        } catch (error) {
          console.error("Upload failed:", error);
        }
      };
      handleUpload(file);

      const userResponseToStore = {
        questionId: currentQuestionId,
        choiceValue: [file.name],
        assessmentId,
        projectId: selectedProject?._id || "",
      };

      await storeUserResponse(
        userLogin ?? "",
        axiosInstance,
        userResponseToStore,
        
      );
    }
    // Reset input so same file can be re-selected later if needed
    event.target.value = "";
  };

  const handleFileSelect = (questionId: string, files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];

    const dt = new DataTransfer();
    dt.items.add(file);

    const inputEl = inputRefs.current[questionId];
    if (inputEl) {
      inputEl.files = dt.files;
      const fakeEvent = {
        target: inputEl,
      } as unknown as React.ChangeEvent<HTMLInputElement>;
      onFileUploadGaps(fakeEvent, questionId);
    }

    const newFile: UploadedFile = {
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      date: new Date().toLocaleDateString("en-GB"),
    };

    setUploadedFiles((prev) => ({
      ...prev,
      [questionId]: [...(prev[questionId] || []), newFile],
    }));
  };

  const handleFileRemove = async (questionId: string, fileId: number) => {
    await deleteEvidenceGap(axiosInstance, assessmentId, questionId);

    setUploadedFiles((prev) => ({
      ...prev,
      [questionId]:
        prev[questionId]?.filter((file) => file.id !== fileId) || [],
    }));
  };

  const handleDragOver = (
    e: React.DragEvent<HTMLDivElement>,
    questionId: string
  ) => {
    e.preventDefault();
    setDragStates((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleDragLeave = (
    e: React.DragEvent<HTMLDivElement>,
    questionId: string
  ) => {
    e.preventDefault();
    setDragStates((prev) => ({ ...prev, [questionId]: false }));
  };

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>,
    questionId: string
  ) => {
    e.preventDefault();
    setDragStates((prev) => ({ ...prev, [questionId]: false }));
    const files = e.dataTransfer.files;
    handleFileSelect(questionId, files);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleImagePreview = async (img: Question) => {
    try {
      console.log("evidence2");
      const res = await getSignedUrlAPIForRead(
        axiosInstance,
        img.name,
        project?._id as string
      );

      const url = res?.data;
      if (url) {
        setSelectedImage(url);
        setSelectedImageName(img.name);
        setIsModalOpen(true);
        setPreviewImageUrl(url);
      }
    } catch (err) {
      console.error("Preview fetch failed", err);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
    setSelectedImageName("");
  };

  const handleViewProject = (project: Project) => {
    dispatch(setSelectedProject(project));

    if (project?.currentAuditStage == "assessment") {
      navigate("/landing/assessor-qstnr");
    } else if (project.currentAuditStage == "gapAndRemediation") {
      navigate("/landing/assessor-gaps");
    }
  };

  const fetchRevise = async () => {
    const response = await fetchAssessorRevises(
      axiosInstance,
      project.id,
      loginUser?.email as string,
      assessmentId
    );
    console.log("fetchAssessorRevises response", response);
    if (response && response.length > 0) {
      dispatch(setReviseQstnObject(response[0]));
      setReviseQstn(response[0].matchedQuestions);
    }
  };

  // Evidence Resolution Functions
  // const getGapWithMatchingQuestion = (
  //   data: ReviseQstnObject | null,
  //   selectedQuestionId: string
  // ): GapWithQuestion | null => {
  //   if (!data || !selectedQuestionId) return null;

  //   const matchedQuestion = data.matchedQuestions?.find(
  //     (q) => q._id === selectedQuestionId
  //   );
  //   if (!matchedQuestion) return null;

  //   let matchedGap = data.identifiedGaps?.find((gap) =>
  //     (gap.oldEvidence || []).some((ev) => ev.questionId === selectedQuestionId)
  //   );

  //   if (!matchedGap) {
  //     matchedGap = data.identifiedGaps?.find((gap) =>
  //       (gap.evidences || []).some((ev) => ev.questionId === selectedQuestionId)
  //     );
  //   }

  //   if (!matchedGap) return null;

  //   const filteredOldEvidence = (matchedGap.oldEvidence || []).filter(
  //     (ev) => ev.questionId === selectedQuestionId
  //   );
  //   const filteredEvidences = (matchedGap.evidences || []).filter(
  //     (ev) => ev.questionId === selectedQuestionId
  //   );

  //   return {
  //     question: matchedQuestion,
  //     gap: {
  //       ...matchedGap,
  //       oldEvidence: filteredOldEvidence,
  //       evidences: filteredEvidences,
  //     },
  //   };
  // };
const getGapWithMatchingQuestion = (
  data: ReviseQstnObject | null,
  gapId: string
): GapWithQuestion | null => {
  if (!data || !gapId) return null;

  // 1️⃣ Find the gap using gapId
  const matchedGap = data.identifiedGaps?.find(
    (gap) => gap.gapId === gapId
  );

  if (!matchedGap) return null;

  // 2️⃣ Extract questionId from the gap (needed for API)
  const questionId =
    matchedGap.oldEvidence?.[0]?.questionId ??
    matchedGap.evidences?.[0]?.questionId ??
    null;

  

  // 4️⃣ Filter evidence belonging only to this questionId
  const filteredOldEvidence = (matchedGap.oldEvidence || []).filter(
    (ev) => ev.questionId === questionId
  );

  const filteredEvidences = (matchedGap.evidences || []).filter(
    (ev) => ev.questionId === questionId
  );

  return {
    gap: {
      ...matchedGap,
      oldEvidence: filteredOldEvidence,
      evidences: filteredEvidences,
    },
  };
};

  const handleSubmitResolution = async (
    resolution: string,
    selectedReviseQstnId: string,
    reviseQstnObject: ReviseQstnObject | null
  ) => {
    try {
      console.log("selectedReviseQstnId", selectedReviseQstnId);
      console.log("reviseQstnObject", reviseQstnObject);
      console.log("resolution", resolution);
      const response = await submitResolutionComment(
        axiosInstance,
        project?.id as string,
        reviseQstnObject?.controlNo || "",
        selectedReviseQstnId,
        resolution
      );
      console.log("Resolution submitted:", response);
      return response;
    } catch (error) {
      console.error("Error submitting resolution:", error);
      throw error;
    }
  };

  const handlePreviewEvidence = async (evidenceName: string) => {
    try {
      console.log("evidenceName1", evidenceName);
      const url = await getSignedUrlAPIForRead(
        axiosInstance,
        evidenceName,
        project._id
      );
      if (url) {
        window.open(url.data, "_blank", "noopener,noreferrer");
      }
    } catch (err) {
      console.error("Failed to fetch signed URL", err);
    }
  };
const handleDownloadEvidence = async (evidenceName: string) => {
  try {
    const signedUrlRes = await getSignedUrlAPIForRead(
      axiosInstance,
      evidenceName,
      project._id
    );

    const signedUrl = signedUrlRes?.data;
    if (!signedUrl) return;

    // Fetch file as BLOB
    const response = await fetch(signedUrl);
    const blob = await response.blob();

    // Create a temporary local object URL
    const blobUrl = window.URL.createObjectURL(blob);

    // Create a download link and trigger it
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = evidenceName; 
    document.body.appendChild(link);
    link.click();
    link.remove();

    // Cleanup
    window.URL.revokeObjectURL(blobUrl);
  } catch (err) {
    console.error("Failed to download file", err);
  }
};



  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };
  const handleSave = async () => {
    if (!selectedFile) {
      dispatch(
        showSnackbar({
          message: "No file selected to upload.",
          severity: "warning",
        })
      );
      return;
    }

    setIsUploading(true);
    try {
      const response = await getAssessmentSignedUploadUrl(
        axiosInstance,
        selectedFile.name,
        selectedFile.type
      );

      const signedUrl = response.data?.signedUrl;
      const uploadedUrl = response.data?.fileUrl;

      if (!signedUrl || !uploadedUrl) {
        throw new Error("Missing signed URL or file URL from response.");
      }

      const uploadResponse = await fetch(signedUrl, {
        method: "PUT",
        headers: { "Content-Type": selectedFile.type },
        body: selectedFile,
      });

      if (!uploadResponse.ok) {
        throw new Error(
          `Failed to upload file to S3: ${uploadResponse.statusText}`
        );
      }

      // Get evidence category from the first matched question's evidence reference
      const firstQuestion = reviseQstnObject?.matchedQuestions?.[0];
      const evidenceCategory = firstQuestion?.evidenceReference || "document";

      const data: EvidenceType = {
        name: selectedFile.name,
        type: selectedFile.type,
        url: uploadedUrl,
        questionId: "new",
        evidenceCategory,
        refName: "",
      };

      const res = await uploadNewEvidence(
        axiosInstance,
        reviseQstnObject.controlNo || "",
        reviseQstnObject.deviceRef || "",
        [data]
      );

      if (res) {
        try {
          const previewRes = await getSignedUrlAssessment(
            axiosInstance,
            data.name
          );
          const previewUrl = previewRes.data;

          const updatedData = { ...data, url: previewUrl };

          dispatch(setSelectedEvidencesAction([...documents, updatedData]));
          dispatch(
            showSnackbar({
              message: "Document uploaded successfully!",
              severity: "success",
            })
          );
          navigate("/landing/AsssessorRevise");
          // Clear selected file after successful upload
          setSelectedFile(null);
        } catch (error) {
          console.error("Error fetching signed URL after upload:", error);
          dispatch(
            showSnackbar({
              message: "Document uploaded, but preview failed.",
              severity: "warning",
            })
          );
        }
      }
    } catch (error) {
      console.error("Upload failed:", error);
      dispatch(
        showSnackbar({
          message: "Failed to upload document.",
          severity: "error",
        })
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleBoxClick = () => {
    fileInputRef.current?.click();
  };
   const removeSelectedFile = () => {
  setSelectedFile(null);
};

 const debouncedSearchforAuditTask = useCallback(
    createDebounce((...args: unknown[]) => {
      const value = args[0] as string;
      dispatch(setSearchFilter(value));
      // Trigger audit task with search term and current compliance type
      auditTask();
    }, 1000),
    [dispatch, auditTask, complianceType]
  );
    const handleSearchChangeForAuditTask = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setLocalSearchValueForAuditTask(value);
      debouncedSearchforAuditTask(value);
    };

      const filteredAuditTasks = useMemo(() => {
        if (!auditTasks || auditTasks.length === 0) return [];
    
        // Filter by completion status only
        if (currentTab === "In Progress") {
          return auditTasks?.filter((task: device) => !task.questionnaire?.isCompletedAllQuestions);
        } else if (currentTab === "Completed") {
          return auditTasks?.filter((task: device) => task.questionnaire?.isCompletedAllQuestions);
        }
    
        return auditTasks;
      }, [auditTasks, currentTab]);
    
  return {
    filteredAuditTasks,
    debouncedSearchforAuditTask,
    localSearchValueForAuditTask,
    handleSearchChangeForAuditTask,
    complianceType,
    setComplianceType,
    activeTab,
    setActiveTab,
    handleComplianceChange,
    handleClearFilters,
    currentTab,
    setCurrentTab,
    handleQstnrChange,
    fetchAssessorGapsStatus,
    project,
    navigate,
    dispatch,
    handleViewQSTNR,
    handleSubmit,
    loginUser,
    auditTasks,
    setAuditTasks,
    auditTask,
    selectedProject,
    axiosInstance,
    onFileUploadGaps,
    questions,
    setQuestions,
    uploadedFiles,
    setUploadedFiles,
    
    dragStates,
    setDragStates,
    isSubmitDisabled,
    setIsSubmitDisabled,
    previewImageUrl,
    setPreviewImageUrl,
    gapsStatus,
    setSelectedAssesmentId,
    submitted,
    setSubmitted,
    selectedImage,
    setSelectedImage,
    selectedImageName,
    setSelectedImageName,
    isModalOpen,
    setIsModalOpen,
    inputRefs,
    EvidenceUploaded,
    setEvidencesUploaded,
    handleFileSelect,
    handleFileRemove,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    formatFileSize,
    handleImagePreview,
    closeModal,
    handleViewProject,
    AssessorGaps,
    assessorGaps,
    assessmentId,
    reviseQstn,
    fetchRevise,
    getGapWithMatchingQuestion,
    handleSubmitResolution,
    handlePreviewEvidence,
    searchTerm,
    handleSearchChange,
    deviceTypeFilter,
    handleDeviceTypeChange,
    gapStatusFilter,
    handleGapStatusChange,
    clearFilters,
    filteredAssessorGaps,
    handleSave,
    resolution,
    setResolution,
    selectedFile,
    setSelectedFile,
    isUploading,
    fileInputRef,
    handleFileChange,
    handleBoxClick,
    search,
    localSearchValue,
    setLocalSearchValue,
    debouncedSearch,
    handleClearAllFiltersAssessorHeader,
    handleSearchChangeAssessorHeader,
    complianceOptions,
    projectStageOptions,
    handlesetProjectStageFilter,
    selectProjectaudit,
    projectStage,
    projects,
    currentPage,
    sort,
    openModal,
    setOpenModal,
    SelectedQstnrItemforAvatar,
    setSelectedQstnrItemforAvatar,
handleDownloadEvidence,
removeSelectedFile,
  };
};
export default useAssessor;
