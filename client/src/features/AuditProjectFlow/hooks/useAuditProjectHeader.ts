import { useState, useEffect } from "react";
import { RootState, useAppSelector, AppDispatch } from "../../../redux/store";
import { useDispatch } from "react-redux";
import { closeSnackbar, showSnackbar } from "../../../redux/phaseSlice";
import { useNavigate } from "react-router-dom";
import { setIsDetailsOpen } from "../../../redux/projectViewSlice";
import { downloadRoc } from "../../../api/rocData";
import useAxios from "../../../api/useAxios";
import { aeInternalAssessor } from "../../../redux/projectManagementSlice";
import { resetIsGapremediation } from "../../../redux/GapsRemediationSlice";
import { publishRoc, fetchAuditDevices } from "../../../api/project";

type SnackbarSeverity = "success" | "error" | "info" | "warning";

export type DropdownItem = {
  label: string;
  value: string;
};

interface AuditDevice {
  department: string;
  deviceRefName: string;
  deviceType: string;
  id: string;
  projectId: string;
  questionnaire: {
    id: string;
    title: string;
    phase: string;
    questions: {
      _id: string;
      type: string;
      text: string;
      userResponse: string | string[];
      choices: { value: string }[];
    }[];
  };
}

const usePVHeader = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const axiosInstance = useAxios();

  /* ------------ REDUX STATE ------------ */
  const isDetailsVisible = useAppSelector(
    (state: RootState) => state.projectView.isDetailsOpen
  );

  const project = useAppSelector(
    (state: RootState) => state.projectView.selectedProject
  );

  const snackbar = useAppSelector((state: RootState) => state.phase.snackbar);

  /* ------------ LOCAL STATE ------------ */
  const [showAEInternalAssesssorsModal, setShowAEInternalAssesssorsModal] =
    useState(false);
  const [showIcons, setShowIcons] = useState(true);
  const [aeInternal, setAEInternal] = useState<aeInternalAssessor[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [filteredAEInternal, setFilteredAEInternal] = useState<
    aeInternalAssessor[]
  >([]);
  const [auditDevices, setAuditDevices] = useState<AuditDevice[]>([]);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState(0);
  const [percentage, setPercentage] = useState("0%");

  /* ------------ CONSTANTS ------------ */
  const sortOptions: DropdownItem[] = [
    { label: "Device", value: "Device" },
    { label: "AE Internal Assessors", value: "AE Internal Assessors" },
    { label: "Requirement", value: "Requirement" },
  ];

  const columns = [
    { key: "name", header: "Full Name" },
    { key: "email", header: "Email" },
    { key: "role", header: "Role" },
    { key: "department", header: "Department" },
    { key: "assignedDevice", header: "Assigned Device Category" },
  ];

  /* ------------ PERCENTAGE CALCULATION ------------ */
  useEffect(() => {
    if (!project?._id) return;

    const loadAuditDevices = async () => {
      try {
        const result = await fetchAuditDevices(axiosInstance, project._id);
        setAuditDevices(result);
      } catch (error) {
        console.error("Failed to load audit devices:", error);
      }
    };

    loadAuditDevices();
  }, [project?._id, axiosInstance]);

  useEffect(() => {
    if (!auditDevices || auditDevices.length === 0) {
      setTotalQuestions(0);
      setAnsweredQuestions(0);
      setPercentage("0%");
      return;
    }

    let total = 0;
    let answered = 0;

    auditDevices.forEach((device) => {
      const questions = device?.questionnaire?.questions || [];
      total += questions.length;

      answered += questions.filter((q) => {
        const res = q.userResponse;

        // string response (short_text / long_text)
        if (typeof res === "string") {
          return res.trim() !== "";
        }

        // array response (single_choice / multiple_choice)
        if (Array.isArray(res)) {
          return res.length > 0;
        }

        return false;
      }).length;
    });

    setTotalQuestions(total);
    setAnsweredQuestions(answered);

    if (total > 0) {
      const calculatedPercentage = ((answered / total) * 100).toFixed(1);
      setPercentage(`${calculatedPercentage}%`);
    } else {
      setPercentage("0%");
    }
  }, [auditDevices]);

  /* ------------ NAVIGATION HANDLERS ------------ */
  const AEListView = () => {
    setShowIcons(false);
    dispatch(setIsDetailsOpen(false));
    navigate("/landing/ProjectView/aelist");
  };

  const AssessmentEvidencetracker = () => {
    navigate("/landing/ProjectView/AssessmentEvidenceTracker");
  };

  const handleBack = () => {
    navigate(-1);
    setShowIcons(!showIcons);
  };

  const handleResetGapRemediation = () => {
    dispatch(resetIsGapremediation());
  };

  /* ------------ PHASE TRANSITION ------------ */
  const handleNextPhase = async () => {
    // Check if assessment is 100% complete
    const completionPercentage = parseFloat(percentage.replace('%', ''));
    
    if (completionPercentage < 100) {
      showSnackbarMessage(
        `Assessment is ${percentage} complete. Please review all questions before proceeding to the next phase.`,
        "warning"
      );
      return;
    }

    try {
      // TODO: Replace this with your actual API endpoint to update project phase
      // Example:
      await axiosInstance.put(`/projects/project-stage-change/${project?._id}`, {
        currentPhase: 'gapAndRemediation',
      });

      showSnackbarMessage(
        "Assessment complete! Moving to next phase.",
        "success"
      );
      
      // Navigate to next phase or refresh project data
      // navigate to the next appropriate phase
      
    } catch (error) {
      console.error("Failed to update project phase:", error);
      showSnackbarMessage(
        "Failed to update project phase. Please try again.",
        "error"
      );
    }
  };

  /* ------------ AE INTERNAL ASSESSORS MODAL ------------ */
  const openAEInternalAssesssorsModal = () =>
    setShowAEInternalAssesssorsModal(true);

  const closeAEInternalAssesssorsModal = () =>
    setShowAEInternalAssesssorsModal(false);

  /* ------------ DETAILS PANEL ------------ */
  const toggleDetails = () => dispatch(setIsDetailsOpen(!isDetailsVisible));

  /* ------------ SNACKBAR ------------ */
  const showSnackbarMessage = (
    message: string,
    severity: SnackbarSeverity = "info"
  ) => {
    dispatch(showSnackbar({ message, severity }));
  };

  const handleSnackbarClose = () => dispatch(closeSnackbar());

  /* ------------ ROC DOWNLOAD ------------ */
  const handleDownloadROC = async () => {
    try {
      if (project && typeof project._id === "string" && project._id) {
        const response = await downloadRoc(axiosInstance, project._id);

        const blob = new Blob([response.data]);
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.setAttribute("download", `roc-${project.projectName}.docx`);
        document.body.appendChild(link);

        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
      } else {
        showSnackbarMessage("Project ID is missing.", "error");
      }
    } catch (error) {
      console.error("ROC Download Failed:", error);
      showSnackbarMessage("Failed to download ROC.", "error");
    }
  };

  /* ------------ ROC PUBLISH ------------ */
  const handlePublishROC = async (projectId: string | undefined) => {
    if (projectId) {
      try {
        const response = await publishRoc(axiosInstance, projectId);
        dispatch(
          showSnackbar({
            message: "ROC published successfully!",
            severity: "success",
          })
        );
        return response;
      } catch {
        dispatch(
          showSnackbar({
            message: "Failed to publish ROC. Please try again later.",
            severity: "error",
          })
        );
      }
    } else {
      dispatch(
        showSnackbar({
          message: "No project selected for ROC publish.",
          severity: "error",
        })
      );
      throw new Error("No project selected");
    }
  };

  return {
    /* State */
    showIcons,
    project,
    isDetailsVisible,
    showAEInternalAssesssorsModal,
    snackbar,
    columns,
    aeInternal,
    setAEInternal,
    searchValue,
    setSearchValue,
    filteredAEInternal,
    setFilteredAEInternal,
    sortOptions,
    axiosInstance,
    totalQuestions,
    answeredQuestions,
    percentage,

    /* Actions */
    toggleDetails,
    openAEInternalAssesssorsModal,
    closeAEInternalAssesssorsModal,
    handleSnackbarClose,
    showSnackbarMessage,
    AEListView,
    AssessmentEvidencetracker,
    navigate,
    handleDownloadROC,
    handleBack,
    handleResetGapRemediation,
    handlePublishROC,
    handleNextPhase,
  };
};

export default usePVHeader;