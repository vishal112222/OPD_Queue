import React from "react";
import usePVHeader from "../hooks/useAuditProjectHeader";
import styles from "../styles/PV360.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import AuditProjectPhases from "./AuditProjectPhases";
import AddNewAEInternalAssesssors from "./AddNewAEInternalAssesssors";
import FeedbackSnackbar from "../../../common/ui/FeedbackSnackbar";
import store from "../../../redux/store";

const AuditProjectHeader: React.FC = () => {
  const {
    project,
    isDetailsVisible,
    toggleDetails,
    showAEInternalAssesssorsModal,
    closeAEInternalAssesssorsModal,
    snackbar,
    handleSnackbarClose,
    AEListView
  } = usePVHeader();
  

  if (!project) {
    return <div>No project selected</div>;
  }

  console.log("This is the snackbar", snackbar)

  return (
    <>
      <div className={styles.container}>
        <div>
          <div className={styles.headingContainer} onClick={toggleDetails}>
            <h1 className={styles.heading}>{project.projectName}</h1>
            <div>
              <p className={styles.details}>
                Project Start Date: {project.updateDtTime.split("T")[0]} | AE
                POC: {project.auditEntity?.assessedEntityname} | PMO:{" "}
                {project.clientInfo?.pocName}
              </p>
            </div>
            {isDetailsVisible ? (
              <KeyboardArrowUpIcon className="w-5 h-5" />
            ) : (
              <KeyboardArrowDownIcon className="w-5 h-5" />
            )}
          </div>
        </div>
        <PrimaryButton
          children={"AE Internal Assessors"}
          onClick={AEListView}
          className={styles.button}
        />
        {showAEInternalAssesssorsModal && (
        <AddNewAEInternalAssesssors 
          open={showAEInternalAssesssorsModal} 
          onClose={closeAEInternalAssesssorsModal} 
        />
      )}
      </div>
      {store.getState().projectView.isDetailsOpen && <AuditProjectPhases />}

      <FeedbackSnackbar
              open={snackbar.open}
              message={snackbar.message}
              severity={snackbar.severity}
              onClose={handleSnackbarClose}
            />
      
    </>
  );
};

export default AuditProjectHeader;
