import React from "react";
import { Typography} from "@mui/material";
import { useCreateProjectForm } from "../hooks/useCreateProjectForm";
import ProgressStepper from "./CreateNewProjectForm/ProgressStepper";
import ProjectDetails from "./CreateNewProjectForm/ProjectDetails";
import ClientDetails from "./CreateNewProjectForm/ClientDetails";
import AssessedEntityDetails from "./CreateNewProjectForm/AssessedEntityDetails";
import AuditTeamDetails from "./CreateNewProjectForm/AuditTeamDetails";
import ScopingQuestionnaire from "./CreateNewProjectForm/ScopingQuestionnaire";
import styles from "../ProjectManagement.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";

const sections = [
  { id: 0, title: "Project Description", component: ProjectDetails },
  { id: 1, title: "Client Details", component: ClientDetails },
  { id: 2, title: "Assessed Entity Details", component: AssessedEntityDetails },
  { id: 3, title: "Audit Team Details", component: AuditTeamDetails },
  { id: 4, title: "Scoping Questionnaire", component: ScopingQuestionnaire },
];

const CreateNewProject: React.FC = () => {
  const { activeStep, formData, handleChange, nextStep, prevStep, submitForm } = useCreateProjectForm();
  const ActiveComponent = sections[activeStep].component;

  return (
    <>
      <Typography variant="h2" className={styles.heading}>
        Create New Project
      </Typography>
      <ProgressStepper activeStep={activeStep} />
      <div className={styles.formComponent}>
        <Typography variant="h3" className={styles.formTitle}>
          {sections[activeStep].title}
        </Typography>
        <ActiveComponent formData={formData} handleChange={handleChange} />
        <div className={styles.navigationButtons}>
          {activeStep > 0 && (
            <PrimaryButton onClick={prevStep} children={"Previous"}/>
          )}
          {activeStep < sections.length - 1 ? (
            <PrimaryButton onClick={nextStep} children={"Next"}/>
          ) : (
            <PrimaryButton onClick={submitForm} children={"Submit"}/>
          )}
        </div>
      </div>
    </>
  );
};

export default CreateNewProject;
