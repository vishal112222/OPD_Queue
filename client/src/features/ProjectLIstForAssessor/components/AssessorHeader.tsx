
import style from '../components/Styles/Assessor.module.css'
import SearchBar from '../../../common/ui/SearchBar'
import {  FormControl } from '@mui/material';
import SelectDropdown from '../../../common/ui/SelectDropdown';
import useAssessor from '../useAssessor';

const AssessorHeader = () => {
     const {handleComplianceChange ,complianceType} = useAssessor();
  return (
     <div className={style.container}>
         <div className={style.PLHeader}>
    <div>
    <h1 className={style.PLHeading}>My Projects</h1>
    </div>
    <div className={style.PLSearch}> 
        <SearchBar value='search' onChange={()=> {}} />
    </div>


    </div>
      {/* Header Section */}
      <div className={style.header}>
        <FormControl className={style.dropdown}>
        <SelectDropdown
       title='Compliance Type'
          options={[
            { value: "PCIDSS", label: "PCI DSS" },
            { value: "ISO27001", label: "ISO 27001" },
            { value: "SOC2", label: "SOC 2" },
            { value: "HIPAA", label: "HIPAA" },
            { value: "GDPR", label: "GDPR" },]}
          value={complianceType}
          onChange={handleComplianceChange}
        />
        </FormControl>

      </div>
   
      </div>
  )
}

export default AssessorHeader