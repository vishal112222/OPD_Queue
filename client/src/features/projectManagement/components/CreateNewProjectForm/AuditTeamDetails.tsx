import React from "react";
import styles from "../../ProjectManagement.module.css";
import SelectDropdown from "../../../../common/ui/SelectDropdown";
import { ProjectFormData } from "../../hooks/useCreateProjectForm";

interface ProjectDetailsProps {
  formData: ProjectFormData;
  handleChange: (field: keyof ProjectFormData, value: string) => void;
}


const AuditTeamDetails: React.FC<ProjectDetailsProps> = ({ formData, handleChange }) => {
  return (
    <div className={styles.teamDetails}>
      <SelectDropdown 
        options={['QSA 1', 'QSA 2']} 
        value={formData.auditTeamQSA} 
        title="QSA (Qualified Security Assessor)" 
        onChange={(event) => handleChange("auditTeamQSA", event.target.value)} 
      />
      <SelectDropdown 
        options={['QA 1', 'QA 2']} 
        value={formData.auditTeamQA} 
        title="QA" 
        onChange={(event) => handleChange("auditTeamQA", event.target.value)} 
      />
    </div>
  );
};

export default AuditTeamDetails;
