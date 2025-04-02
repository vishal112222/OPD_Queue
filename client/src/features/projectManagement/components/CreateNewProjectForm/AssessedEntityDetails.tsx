import React from 'react';
import TextInput from "../../../../common/ui/TextInput";
import styles from "../../ProjectManagement.module.css";
import { Radio, Typography, FormControlLabel } from "@mui/material";
import { ProjectFormData } from "../../hooks/useCreateProjectForm";

interface ProjectDetailsProps {
  formData: ProjectFormData;
  handleChange: (field: keyof ProjectFormData, value: string | boolean) => void;
}


const AssessedEntityDetails: React.FC<ProjectDetailsProps> = ({ formData, handleChange }) => {
  // const [same, setSame] = useState(false);

  return (
    <div className={styles.AEdetails}>
      <div className={styles.radio}>
      <FormControlLabel control={<Radio checked={!formData.isSameEntity} onChange={() => handleChange("isSameEntity", false)} />} label="Yes" />
      <FormControlLabel control={<Radio checked={formData.isSameEntity} onChange={() => handleChange("isSameEntity", true)}/>} label="No, this audit is for another entity" />
      </div>
      
      {formData.isSameEntity && (
        <div className={styles.details}>
          <div className={styles.formRow}>
            <div>
              <Typography variant="body2">Client Name</Typography>
              <TextInput className={styles.clientTextInput} value={formData.aeName} onChange={(e) => handleChange("aeName", e.target.value)}  />
            </div>
            <div>
              <Typography variant="body2">Doing business as (DBA)</Typography>
              <TextInput className={styles.clientTextInput} value={formData.aeDba} onChange={(e) => handleChange("aeDba", e.target.value)} />
            </div>
            <div>
              <Typography variant="body2">Website link</Typography>
              <TextInput className={styles.clientTextInput} value={formData.aeWebsite} onChange={(e) => handleChange("aeWebsite", e.target.value)} />
            </div>
          </div>
          <div className={styles.formRow}>
            <div>
              <Typography variant="body2">POC name</Typography>
              <TextInput className={styles.clientTextInput} value={formData.aePOC} onChange={(e) => handleChange("aePOC", e.target.value)} />
            </div>
            <div>
              <Typography variant="body2">Contact number</Typography>
              <TextInput className={styles.clientTextInput} value={formData.aeContactNumber} onChange={(e) => handleChange("aeContactNumber", e.target.value)} />
            </div>
            <div>
              <Typography variant="body2">Email address</Typography>
              <TextInput className={styles.clientTextInput} value={formData.aeEmail} onChange={(e) => handleChange("aeEmail", e.target.value)} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssessedEntityDetails;
