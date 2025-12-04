import style from "../components/AEPoc.module.css";
import SearchBar from "../../../common/ui/SearchBar";
import { Button, ButtonGroup} from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import useAEPoc from "../useAEPoc";
import { Building2 } from "lucide-react";
import React from "react";

const AEPocHeader: React.FC = () => {
  const {
    setActiveTab,
    handleComplianceChange,
    handleProjectPhase,
    activeTab,
    complianceType,
    selectedPhase,
    
    localSearchValue,
    handleSearchChange,

  } = useAEPoc();


  return (
    <React.Fragment>
      <div className={style.container}>
        <div className={style.PLHeader}>
          <div>
            <h1 className={style.PLHeading}>My Projects</h1>
          </div>
          <div className={style.PLSearch}>
            <SearchBar value={localSearchValue}  placeholder="Search Projects" onChange={handleSearchChange} />
          </div>
        </div>
        {/* Header Section */}
        <div className={style.header}>
          <div className={style.dropdown}>
            <SelectDropdown
              title="Compliance Type"
              options={[
                { value: "PCIDSS V4.0", label: "PCIDSS V4.0" },
                { value: "ISO 27001", label: "ISO 27001" },
                { value: "SOC", label: "SOC" },
                { value: "HIPAA", label: "HIPAA" },
                { value: "GDPR", label: "GDPR" },
              ]}
              value={complianceType}
              onChange={handleComplianceChange}
            />

         

          <SelectDropdown
              title="Project Phase"
              options={[
                { value: "preScoping", label: "Pre Scoping" },
                { value: "scoping", label: "Scoping" },
              ]}
              value={selectedPhase}
              onChange={handleProjectPhase}
            />
               
          </div>

          <ButtonGroup className={style.tabGroup}>
            <Button
              className={`${style.tabButton} ${
                activeTab === "Current" ? style.activeTab : style.inactiveTab
              }`}
              onClick={() => setActiveTab("Current")}
            >
              <div className={style.currentprior}> Current</div>
            </Button>
            <Button
              className={`${style.tabButton} ${
                activeTab === "Prior" ? style.activeTab : style.inactiveTab
              }`}
              onClick={() => setActiveTab("Prior")}
            >
              <div className={style.currentprior}> Prior</div>
            </Button>
          </ButtonGroup>
        </div>
      </div>

      <div className={style.mobileContainer}>
        <div className={style.PLHeader}>
          <Building2 size={29} />
          <div className={style.PLSearch}>
            <SearchBar value="search" onChange={() => {}} />
          </div>
        </div>
        <div className={style.headerContainer}>
          <h1 className={style.PLHeading}>My Projects</h1>
          <ButtonGroup className={style.tabGroup}>
            <Button
              className={`${style.tabButton} ${
                activeTab === "Current" ? style.activeTab : style.inactiveTab
              }`}
              onClick={() => setActiveTab("Current")}
            >
              Current
            </Button>
            <Button
              className={`${style.tabButton} ${
                activeTab === "Prior" ? style.activeTab : style.inactiveTab
              }`}
              onClick={() => setActiveTab("Prior")}
            >
              Prior
            </Button>
          </ButtonGroup>
        </div>

        {/* Mobile Filters */}
        {/* <div className={style.mobileFilters}>
          {filters.map((filter) => (
            <button
              key={filter}
              className={`${style.filterButton} ${
                selectedFilter === filter ? style.filterButtonActive : ""
              }`}
              onClick={() => {
                setSelectedFilter(filter);
                handleComplianceChange({ target: { value: filter } });
              }}
            >
              {filter}
            </button>
          ))}
        </div> */}
      </div>
    </React.Fragment>
  );
};

export default AEPocHeader;
