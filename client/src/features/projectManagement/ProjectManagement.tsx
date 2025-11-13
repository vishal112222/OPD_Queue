// import React from 'react';
import styles from "./ProjectManagement.module.css";
import useProjectManagement from "./useProjectManagement";
import ProjectManagementHeader from "./components/ProjectManagementHeader";
import ProjectFilter from "./components/ProjectFilter";
import ProjectManagementListView from "./components/ProjectManagementListView";
import ProjectManagementGridView from "./components/ProjectManagementGridView";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";

const ProjectManagement = () => {
  const { 
    viewMode,
    snackbarOpen,
    snackbarMessage,
    snackbarSeverity,
    handleSnackbarClose,
    showSnackbar,
  } = useProjectManagement();

  return (
    <div className={styles.mainContainer}>
      <ProjectManagementHeader />
      <div className={styles.bodyContainer}>
        
        <ProjectFilter />
        <div className={styles.scrollableArea}>
          <div className={styles.gridContainer}></div>
          {viewMode === "list" ? (
            <ProjectManagementListView showSnackbar={showSnackbar} />
          ) : (
            <ProjectManagementGridView showSnackbar={showSnackbar} />
          )}
        </div>
      </div>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={handleSnackbarClose}
      >
        <MuiAlert
          elevation={6}
          variant="filled"
          onClose={handleSnackbarClose}
          severity={snackbarSeverity}
        >
          {snackbarMessage}
        </MuiAlert>
      </Snackbar>
    </div>
  );
};
export default ProjectManagement;