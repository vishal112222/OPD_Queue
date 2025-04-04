import React from "react";
import styles from "../../ProjectManagement.module.css";
import SelectDropdown from "../../../../common/ui/SelectDropdown";
import { NewProject } from "../../../../redux/createNewProjectSlice";

interface ProjectDetailsProps {
  formData: NewProject;
  handleChange: (field: keyof NewProject, value: string) => void;
}


const AuditTeamDetails: React.FC<ProjectDetailsProps> = ({ formData, handleChange }) => {
  return (
    <div className={styles.teamDetails}>
      <SelectDropdown 
        options={['67dbab62da0694be4e5b4319']} 
        value={formData.QSA} 
        title="QSA (Qualified Security Assessor)" 
        onChange={(event) => handleChange("QSA", event.target.value)} 
      />
      <SelectDropdown 
        options={['67dbe92d99804f3d495da3ce']} 
        value={formData.QA} 
        title="QA" 
        onChange={(event) => handleChange("QA", event.target.value)} 
      />
    </div>
  );
};

export default AuditTeamDetails;
