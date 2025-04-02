import React from "react";
import { Typography } from "@mui/material";
import { useCreateProjectForm } from "../hooks/useCreateProjectForm";
import ProgressStepper from "./CreateNewProjectForm/ProgressStepper";
import ProjectDetails from "./CreateNewProjectForm/ProjectDetails";
import ClientDetails from "./CreateNewProjectForm/ClientDetails";
import AssessedEntityDetails from "./CreateNewProjectForm/AssessedEntityDetails";
import AuditTeamDetails from "./CreateNewProjectForm/AuditTeamDetails";
import ScopingQuestionnaire from "./CreateNewProjectForm/ScopingQuestionnaire";
import styles from "../ProjectManagement.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import { NavLink } from "react-router-dom";

const sections = [
  { id: 0, title: "1. Project Description", component: ProjectDetails },
  { id: 1, title: "2. Client Details", component: ClientDetails },
  {
    id: 2,
    title: "3. Assessed Entity Details",
    component: AssessedEntityDetails,
  },
  { id: 3, title: "4. Audit Team Details", component: AuditTeamDetails },
  { id: 4, title: "5. Scoping Questionnaire", component: ScopingQuestionnaire },
];

const CreateNewProject: React.FC = () => {
  const { activeStep, formData, handleChange, nextStep, prevStep, submitForm } =
    useCreateProjectForm();
  const ActiveComponent = sections[activeStep].component;

  return (
    <div className={styles.projectForm}>
      <div className={styles.navigation}>
        <NavLink to="/landing/project-management">
          <ArrowBackIosIcon className={styles.icon} />
        </NavLink>
        Project Overview
      </div>
      <ProgressStepper activeStep={activeStep} />
      <Typography variant="h2" className={styles.heading}>
        Create New Project
      </Typography>
      <Typography variant="h3" className={styles.formTitle}>
        {sections[activeStep].title}
      </Typography>
      <div className={styles.formComponent}>
        <ActiveComponent formData={formData} handleChange={handleChange} />
        <div className={styles.navigationButtons}>
          {activeStep > 0 && (
            <PrimaryButton onClick={prevStep} children={"Previous"} />
          )}
          {activeStep < sections.length - 1 ? (
            <PrimaryButton onClick={nextStep} children={"Next"} />
          ) : (
            <PrimaryButton onClick={submitForm} children={"Submit"} />
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateNewProject;
