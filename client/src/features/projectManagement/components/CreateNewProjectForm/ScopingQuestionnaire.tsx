import React from 'react'
import styles from '../../ProjectManagement.module.css'
import SelectDropdown from '../../../../common/ui/SelectDropdown'
import { NewProject } from "../../../../redux/createNewProjectSlice";

interface ProjectDetailsProps {
  formData: NewProject;
  handleChange: (field: keyof NewProject, value: string) => void;
}

const ScopingQuestionnaire : React.FC<ProjectDetailsProps> = ({ formData, handleChange }) => {
  return (
    <React.Fragment>
      <div className={styles.teamDetails}>
      <SelectDropdown options={['Scoping Questionnaire 1', 'Scoping Questionnaire 2']} value={formData.scopingQSTRNR} title="Scoping Questionnaire" onChange={(event) => handleChange("scopingQSTRNR", event.target.value)} />
      </div>
    </React.Fragment>
  )
}

export default ScopingQuestionnaire
