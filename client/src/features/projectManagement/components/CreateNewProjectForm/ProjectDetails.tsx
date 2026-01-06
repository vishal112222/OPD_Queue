import React from "react";
import { Typography } from "@mui/material";
import styles from "../../ProjectManagement.module.css";
import { NewProject } from "../../../../redux/createNewProjectSlice";
import CommonTextField from "../../../../common/ui/CommonTextField";

interface ProjectDetailsProps {
  formData: NewProject;
  handleChange: (field: keyof NewProject, value: string) => void;
  nameError?: string;
}

const ProjectDetails: React.FC<ProjectDetailsProps> = ({
  formData,
  handleChange,
  nameError,
}) => {
  return (
    <div className={styles.details}>
      <Typography className={styles.projectnametext}>Project Name <span className={styles.starspan}> * </span></Typography>
      <CommonTextField
        className={styles.textInput}
        value={formData.projectName}
        onChange={(e) => handleChange("projectName", e.target.value)}
        errorText={nameError}
      />
      
      <Typography className={styles.projectnametext}>Project Description <span className={styles.starspan}> * </span></Typography>
      <CommonTextField multiline rows={4} className={styles.textInput}  value={formData.description} onChange={(e) => handleChange("description", e.target.value)} />
    </div>
  );
};

export default ProjectDetails;
