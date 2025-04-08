import React from "react";
import usePVHeader from "../hooks/useAuditProjectHeader";
import styles from "../styles/PV360.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import AuditProjectPhases from "./AuditProjectPhases";

const AuditProjectHeader: React.FC = () => {
  const { project, isDetailsVisible, toggleDetails } = usePVHeader();

  if (!project) {
    return <div>No project selected</div>;
  }

  return (
    <>
    <div className={styles.container}>
      <div>
        <div className="flex items-center gap-2 cursor-pointer" onClick={toggleDetails}>
          <h1 className={styles.heading}>{project.projectName}</h1>
          {isDetailsVisible ? (
            <KeyboardArrowUpIcon className="w-5 h-5" />
          ) : (
            <KeyboardArrowDownIcon className="w-5 h-5" />
          )}
        </div>

        {isDetailsVisible && (
          
          <div className={styles.details}>
            <p>
              • Project Start Date: {project.updateDtTime
              } | AE POC: {project.aepoc}
            </p>
            <p>
              • Company Name: {project.company} | Industry: {project.industry} |
              Size: {project.size}
            </p>
            <p>• PMO: {project.pmo}</p>
          </div>
        )}
      </div>
      <PrimaryButton children={"View Stakeholder"} onClick={() => {}} className={styles.button} />
      </div>
      {isDetailsVisible && (
      <AuditProjectPhases />)}
      </>
  );
};

export default AuditProjectHeader;
