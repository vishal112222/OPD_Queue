import React from 'react'
import styles from '../../ProjectManagement.module.css'
import SelectDropdown from '../../../../common/ui/SelectDropdown'
import { ProjectFormData } from "../../hooks/useCreateProjectForm";

interface ProjectDetailsProps {
  formData: ProjectFormData;
  handleChange: (field: keyof ProjectFormData, value: string) => void;
}

const ScopingQuestionnaire : React.FC<ProjectDetailsProps> = ({ formData, handleChange }) => {
  return (
    <React.Fragment>
      <div className={styles.teamDetails}>
      <SelectDropdown options={['Scoping Questionnaire 1', 'Scoping Questionnaire 2']} value={formData.scopingQuestionnaire} title="Scoping Questionnaire" onChange={(event) => handleChange("scopingQuestionnaire", event.target.value)} />
      </div>
    </React.Fragment>
  )
}

export default ScopingQuestionnaire
