import React from 'react';
import TextInput from "../../../../common/ui/TextInput";
import styles from "../../ProjectManagement.module.css";
import { Radio, Typography, FormControlLabel } from "@mui/material";
import { NewProject, auditEntity } from "../../../../redux/createNewProjectSlice";

interface ProjectDetailsProps {
  formData: NewProject;
  handleChange: <K extends keyof NewProject>(field: K, value: NewProject[K]) => void;
}

const AssessedEntityDetails: React.FC<ProjectDetailsProps> = ({ formData, handleChange }) => {
  const updateAuditEntity = <K extends keyof auditEntity>(field: K, value: auditEntity[K]) => {
    handleChange("auditEntity", { 
      ...formData.auditEntity, 
      [field]: value ?? ""  // Ensure no undefined values 
    } as auditEntity);
  };

  return (
    <div className={styles.AEdetails}>
      <div className={styles.radio}>
        <FormControlLabel 
          control={<Radio checked={formData.isSameEntity} onChange={() => handleChange("isSameEntity", true)} />} 
          label="Yes" 
        />
        <FormControlLabel 
          control={<Radio checked={!formData.isSameEntity} onChange={() => handleChange("isSameEntity", false)} />} 
          label="No, this audit is for another entity" 
        />
      </div>

      {!formData.isSameEntity && (
        <div className={styles.details}>
          <div className={styles.formRow}>
            <div>
              <Typography variant="body2">Assessed entity name</Typography>
              <TextInput 
                className={styles.clientTextInput} 
                value={formData.auditEntity?.assessedEntityname ?? ""} 
                onChange={(e) => updateAuditEntity("assessedEntityname", e.target.value)} 
              />
            </div>
            <div>
              <Typography variant="body2">Doing business as (DBA)</Typography>
              <TextInput 
                className={styles.clientTextInput} 
                value={formData.auditEntity?.assessedDba ?? ""} 
                onChange={(e) => updateAuditEntity("assessedDba", e.target.value)} 
              />
            </div>
            <div>
              <Typography variant="body2">Website link</Typography>
              <TextInput 
                className={styles.clientTextInput} 
                value={formData.auditEntity?.assessedWebsiteLink ?? ""} 
                onChange={(e) => updateAuditEntity("assessedWebsiteLink", e.target.value)} 
              />
            </div>
          </div>
          <div className={styles.formRow}>
            <div>
              <Typography variant="body2">POC name</Typography>
              <TextInput 
                className={styles.clientTextInput} 
                value={formData.auditEntity?.pocName ?? ""} 
                onChange={(e) => updateAuditEntity("pocName", e.target.value)} 
              />
            </div>
            <div>
              <Typography variant="body2">Contact number</Typography>
              <TextInput 
                className={styles.clientTextInput} 
                type="number"
                value={formData.auditEntity?.pocPhoneNumber?.toString() ?? ""} 
                onChange={(e) => updateAuditEntity("pocPhoneNumber", e.target.value ? Number(e.target.value) : undefined)} 
              />
            </div>
            <div>
              <Typography variant="body2">Email address</Typography>
              <TextInput
                required  
                className={styles.clientTextInput} 
                value={formData.auditEntity?.pocEmail ?? ""} 
                onChange={(e) => updateAuditEntity("pocEmail", e.target.value)} 
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssessedEntityDetails;
