import React from "react";
import SelectDropdown from "../../common/ui/SelectDropdown";
import style from "./styles/PLHeader.module.css";
import {
  resetProjectFilters,
  setProjectStatusFilter,
} from "../../redux/projectManagementSlice";
import SearchBar from "../../common/ui/SearchBar";
import { usePLFilters } from "./hooks/usePLFilters";

const PLFilters: React.FC = () => {
  const {
    dispatch,
    projectStatus,
    selectedTimeline,
    setSelectedTimeline,
    handleOngoingProjectsChange,
    handleSearchChange,
    localSearchValue,
    setLocalSearchValue,
  } = usePLFilters();

  return (
    <div className={style.PLFilters}>
      <SearchBar
        className={style.projectSearch}
        placeholder="Search Project Name"
        value={localSearchValue}
        onChange={handleSearchChange}
      />
      <SelectDropdown
        value={projectStatus}
        onChange={(e) => dispatch(setProjectStatusFilter(e.target.value))}
        title="Project Status"
        options={["Active", "Inactive", "In-Progress"]}
      />
      <SelectDropdown
        value={selectedTimeline}
        onChange={(e) => handleOngoingProjectsChange(e.target.value)}
        title="Ongoing Projects"
        options={["Last week", "Last month", "Last 6 months"]}
      />
      <button
        onClick={() => {
          dispatch(resetProjectFilters());
          setSelectedTimeline("");
          setLocalSearchValue("");
          
        }}
        className={style.ClearAllButton}
      >
        X Clear all
      </button>
    </div>
  );
};

export default PLFilters;
