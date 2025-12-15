import { useState } from "react";
import { RootState, useAppSelector, AppDispatch } from "../../../redux/store";
import { useDispatch } from "react-redux";
import { closeSnackbar, showSnackbar } from "../../../redux/phaseSlice";
import { useNavigate } from "react-router-dom";
import { setIsDetailsOpen } from "../../../redux/projectViewSlice";
import { downloadRoc } from "../../../api/rocData";
import useAxios from "../../../api/useAxios";
import { aeInternalAssessor } from "../../../redux/projectManagementSlice";
import { resetIsGapremediation } from "../../../redux/GapsRemediationSlice";
import { publishRoc } from "../../../api/project";

type SnackbarSeverity = "success" | "error" | "info" | "warning";

export type DropdownItem = {
  label: string;
  value: string;
};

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

  // ROC PUBLISH
  const handlePublishROC=async (projectId: string | undefined ) => {
    if (projectId){
     try {
       
            const response = await publishRoc(axiosInstance, projectId)
            dispatch(showSnackbar({
              message: 'ROC published successfully!',
              severity: 'success'
            }));
            return response;

    }catch{
      dispatch(showSnackbar({
        message: 'Failed to publish ROC. Please try again later.',
        severity: 'error'
      }));
    }
    }
    else{
      dispatch(showSnackbar({
        message: 'No project selected for ROC publish.',
        severity: 'error'
      }))
      throw new Error("No project selected");
    }
  }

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
    handlePublishROC
  };
};

export default usePVHeader;