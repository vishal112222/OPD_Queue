import React from "react";
import SelectDropdown from "../../common/ui/SelectDropdown";
import style from "./styles/PLHeader.module.css";
import { usePLFilters } from "./hooks/usePLFilters";

const PLFilters: React.FC = () => {
  const { filters, handleFilterChange } = usePLFilters();

  return (
    <div className={style.PLFilters}>
      <SelectDropdown
        value={filters.projectStatus}
        onChange={(value) => handleFilterChange("projectStatus", value.target.value)}
        title="Project Status"
        options={["", "New", "In Progress", "Peer Review", "QA Review"]}
      />
      <SelectDropdown
        value={filters.projectPriority}
        onChange={(value) => handleFilterChange("projectPriority", value.target.value)}
        title="Project Priority"
        options={["", "High", "Medium", "Low"]}
      />
      <SelectDropdown
        value={filters.activeProjects}
        onChange={(value) => handleFilterChange("activeProjects", value.target.value)}
        title="Active Projects"
        options={["", "This week", "Past week", "Past 30 days"]}
      />
    </div>
  );
};

export default PLFilters;
