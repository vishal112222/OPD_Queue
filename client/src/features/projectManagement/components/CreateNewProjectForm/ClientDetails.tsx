import React from "react";
import TextInput from "../../../../common/ui/TextInput";
import styles from "../../ProjectManagement.module.css";
import { Typography } from "@mui/material";

import { ProjectFormData } from "../../hooks/useCreateProjectForm";

interface ProjectDetailsProps {
  formData: ProjectFormData;
  handleChange: (field: keyof ProjectFormData, value: string) => void;
}

const ClientDetails: React.FC<ProjectDetailsProps> = ({ formData, handleChange }) => {
  return (
    <React.Fragment>
      <div className={styles.details}>
        <div className={styles.formRow}>
          <div>
            <Typography variant="body2">Client Name</Typography>
            <TextInput className={styles.clientTextInput} value={formData.clientName} onChange={(e) => handleChange("clientName", e.target.value)} />
          </div>
          <div>
            <Typography variant="body2">
            Doing business as (DBA)
            </Typography>
            <TextInput className={styles.clientTextInput} value={formData.dba} onChange={(e) => handleChange("dba", e.target.value)} />
          </div>
          <div>
            <Typography variant="body2">
            Website link
            </Typography>
            <TextInput className={styles.clientTextInput} value={formData.website} onChange={(e) => handleChange("website", e.target.value)} />
          </div>
        </div>
        <div className={styles.formRow}>
          <div>
            <Typography variant="body2">POC name</Typography>
            <TextInput className={styles.clientTextInput} value={formData.pocName} onChange={(e) => handleChange("pocName", e.target.value)}/>
          </div>
          <div>
            <Typography variant="body2">
            Contact number
            </Typography>
            <TextInput className={styles.clientTextInput} value={formData.contactNumber} onChange={(e) => handleChange("contactNumber", e.target.value)} />
          </div>
          <div>
            <Typography variant="body2">
            Email address
            </Typography>
            <TextInput className={styles.clientTextInput} value={formData.email} onChange={(e) => handleChange("email", e.target.value)} />
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default ClientDetails;
