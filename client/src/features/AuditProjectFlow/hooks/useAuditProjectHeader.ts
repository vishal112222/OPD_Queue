import { useState } from "react";
import { RootState, useAppSelector } from "../../../redux/store";
import { useDispatch } from "react-redux";
import { closeSnackbar, showSnackbar } from "../../../redux/projectViewSlice";
import { useNavigate } from "react-router-dom";

// You can still define the type here for convenience
type SnackbarSeverity = "success" | "error" | "info" | "warning";

const usePVHeader = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [isDetailsVisible, setIsDetailsVisible] = useState(false);
  const [showAEInternalAssesssorsModal, setShowAEInternalAssesssorsModal] =
    useState(false);

  const AEListView = () =>{
    navigate("/landing/ProjectView/aelist");
  }

  const openAEInternalAssesssorsModal = () => {
    setShowAEInternalAssesssorsModal(true);
  };
  const closeAEInternalAssesssorsModal = () => {
    setShowAEInternalAssesssorsModal(false);
  };
  const project = useAppSelector(
    (state: RootState) => state.projectView.selectedProject
  );
  const toggleDetails = () => {
    setIsDetailsVisible(!isDetailsVisible);
  };

  const snackbar = useAppSelector(
  (state:RootState) => state.projectView.snackbar
  )

  const handleSnackbarClose = () =>{
    dispatch(closeSnackbar())
  }

    const showSnackbarMessage = (
      message: string,
      severity: SnackbarSeverity = "info"
    ) => {
      dispatch(showSnackbar({ message, severity }));
      console.log("Snackbar message:", message);
    };

  return {
    project,
    isDetailsVisible,
    toggleDetails,
    showAEInternalAssesssorsModal,
    setShowAEInternalAssesssorsModal,
    openAEInternalAssesssorsModal,
    closeAEInternalAssesssorsModal,
    handleSnackbarClose,
    snackbar,
    showSnackbarMessage,
    AEListView
  };
};

export default usePVHeader;
