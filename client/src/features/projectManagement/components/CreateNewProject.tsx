import React from "react";
import { Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import ProgressStepper from "./CreateNewProjectForm/ProgressStepper";
import ProjectDetails from "./CreateNewProjectForm/ProjectDetails";
import ClientDetails from "./CreateNewProjectForm/ClientDetails";
import AssessedEntityDetails from "./CreateNewProjectForm/AssessedEntityDetails";
import AuditTeamDetails from "./CreateNewProjectForm/AuditTeamDetails";
import ScopingQuestionnaire from "./CreateNewProjectForm/ScopingQuestionnaire";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import styles from "../ProjectManagement.module.css";
import { useCreateNewProject } from "../hooks/useCreateNewProject";
import { prevStep, updateFormField } from "../../../redux/createNewProjectSlice";

const sections = [
  { id: 0, title: "1. Project Description", component: ProjectDetails },
  { id: 1, title: "2. Client Details", component: ClientDetails },
  { id: 2, title: "3. Assessed Entity Details", component: AssessedEntityDetails },
  { id: 3, title: "4. Audit Team Details", component: AuditTeamDetails },
  { id: 4, title: "5. Scoping Questionnaire", component: ScopingQuestionnaire },
];

const CreateNewProject: React.FC = () => {
  const {
    activeStep,
    Project,
    isLoading,
    error,
    dispatch,
    handleCreateProject,
    handleUpdateProject,
    handleSubmit,
    formType
  } = useCreateNewProject();

  const ActiveComponent = sections[activeStep].component;

  return (
    <div className={styles.projectForm}>
      <div className={styles.navigation}>
        <NavLink to="/landing/project-management">
          <ArrowBackIosIcon className={styles.icon} />
        </NavLink>
        Project Overview
      </div>
      { formType === "add" ? (
      <Typography variant="h2" className={styles.heading}>
        Create New Project
      </Typography>
      ) : (
      <Typography variant="h2" className={styles.heading}>
        Edit Project
      </Typography>

      )
        }
      <ProgressStepper activeStep={activeStep} />
      <Typography variant="h3" className={styles.formTitle}>
        {sections[activeStep].title}
      </Typography>
      <div className={styles.formComponent}>
        <ActiveComponent
          formData={Project}
          handleChange={(field, value) =>
            dispatch(updateFormField({ field, value }))
          }
        />
        <div className={styles.navigationButtons}>
          {activeStep > 0 && (
            <PrimaryButton onClick={() => dispatch(prevStep())}>
              Previous
            </PrimaryButton>
          )}
          {activeStep < sections.length - 1 ? (
            <PrimaryButton
              onClick={activeStep === 0 ? handleCreateProject : handleUpdateProject}
              disabled={isLoading}
            >
              Next
            </PrimaryButton>
          ) : (
            <PrimaryButton onClick={handleSubmit} disabled={isLoading}>
              Submit
            </PrimaryButton>
          )}
        </div>
        {error && <Typography color="error">{error}</Typography>}
      </div>
    </div>
  );
};

export default CreateNewProject;
