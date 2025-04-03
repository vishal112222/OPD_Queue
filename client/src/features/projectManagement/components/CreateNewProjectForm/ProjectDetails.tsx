import React from "react";
import TextInput from "../../../../common/ui/TextInput";
import { Typography } from "@mui/material";
import styles from "../../ProjectManagement.module.css";
import { ProjectFormData } from "../../hooks/useCreateProjectForm";

interface ProjectDetailsProps {
  formData: ProjectFormData;
  handleChange: (field: keyof ProjectFormData, value: string) => void;
}

const ProjectDetails: React.FC<ProjectDetailsProps> = ({ formData, handleChange }) => {
  return (
    <div className={styles.details}>
      <Typography variant="body2"><b>Project Name *</b></Typography>
      <TextInput className={styles.textInput} value={formData.projectName} onChange={(e) => handleChange("projectName", e.target.value)} />
      
      <Typography variant="body2"><b>Project Description *</b></Typography>
      <TextInput value={formData.projectDescription} onChange={(e) => handleChange("projectDescription", e.target.value)} />
    </div>
  );
};

export default ProjectDetails;
