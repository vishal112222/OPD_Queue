import style from "../components/Styles/Assessor.module.css";
import SearchBar from "../../../common/ui/SearchBar";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import useAssessor from "../useAssessor";

const AssessorHeader = () => {
  const {
    // handleComplianceChange,
    // complianceType,
    handleSearchChangeAssessorHeader,
    localSearchValue,
    // complianceOptions,
    projectStageOptions,
    selectProjectaudit,
    handlesetProjectStageFilter,
  } = useAssessor();

  return (
    <div className={style.container}>
      <div className={style.PLHeader}>
        <div>
          <h1 className={style.PLHeading}>My Projects</h1>
          <img
            className={style.mobileProjectLogo}
            src="https://img.icons8.com/?size=100&id=25391&format=png&color=000000"
            alt=""
            width={40}
          />
        </div>
        <div className={style.PLSearch}>
          <SearchBar
            placeholder="Search Projects"
            value={localSearchValue}
            onChange={handleSearchChangeAssessorHeader}
          />
        </div>
      </div>
      {/* Header Section */}
      <div className={style.header}>
        {/* <SelectDropdown
            title="Compliance type"
            options={complianceOptions}
            value={complianceType}
            onChange={handleComplianceChange}
          /> */}
        <h1 className={style.PLMobileHeading}>My Projects</h1>
        <SelectDropdown
          title="Project Phase"
          options={projectStageOptions || []}
          value={selectProjectaudit}
          onChange={handlesetProjectStageFilter}
          className={style.SelectDropdownMobile}
        />
      </div>
    </div>
  );
};

export default AssessorHeader;
