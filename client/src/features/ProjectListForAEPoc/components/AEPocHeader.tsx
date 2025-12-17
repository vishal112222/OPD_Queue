import style from "../components/AEPoc.module.css";
import SearchBar from "../../../common/ui/SearchBar";
import { Button, ButtonGroup } from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import useAEPoc from "../useAEPoc";
import { Building2 } from "lucide-react";
import React, { useEffect } from "react";

const AEPocHeader: React.FC = () => {
  const {
    setCurrentActiveTab,
    handleComplianceChange,
    handleProjectPhase,
    activeTab,
    complianceType,
    selectedPhase,
    localSearchValue,
    handleSearchChange,
    fetchComplianceType,
    fetchProjectPhaseLookup,
    complianceOptions,
    phaseOptions,
  } = useAEPoc();
  useEffect(() => {
    fetchComplianceType();
    fetchProjectPhaseLookup();
  }, []);

  return (
    <React.Fragment>
      <div className={style.container}>
        <div className={style.PLHeader}>
          <div>
            <h1 className={style.PLHeading}>My Projects</h1>
          </div>
          <div className={style.PLSearch}>
            <SearchBar
              value={localSearchValue}
              placeholder="Search Projects"
              onChange={handleSearchChange}
            />
          </div>
        </div>
        {/* Header Section */}
        <div className={style.header}>
          <div className={style.dropdown}>
            <SelectDropdown
              title="Compliance Type"
              options={complianceOptions}
              value={complianceType}
              onChange={handleComplianceChange}
            />

            <SelectDropdown
              title="Project Phase"
              options={phaseOptions}
              value={selectedPhase}
              onChange={handleProjectPhase}
            />
          </div>

          <ButtonGroup className={style.tabGroup}>
            <Button
              className={`${style.tabButton} ${
                activeTab === "Current" ? style.activeTab : style.inactiveTab
              }`}
              onClick={() => setCurrentActiveTab("Current")}
            >
              <div className={style.currentprior}> Current</div>
            </Button>
            <Button
              className={`${style.tabButton} ${
                activeTab === "Prior" ? style.activeTab : style.inactiveTab
              }`}
              onClick={() => setCurrentActiveTab("Prior")}
            >
              <div className={style.currentprior}> Prior</div>
            </Button>
          </ButtonGroup>
        </div>
      </div>

      <div className={style.mobileContainer}>
        <div className={style.PLHeader}>
          <Building2 size={28} className={style.mobileProjectLogo} />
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
              onClick={() => setCurrentActiveTab("Current")}
            >
              Current
            </Button>
            <Button
              className={`${style.tabButton} ${
                activeTab === "Prior" ? style.activeTab : style.inactiveTab
              }`}
              onClick={() => setCurrentActiveTab("Prior")}
            >
              Prior
            </Button>
          </ButtonGroup>
        </div>
      </div>
    </React.Fragment>
  );
};

export default AEPocHeader;
