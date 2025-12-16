import React from "react";
import usePhaseBreadcrumbs from "../hooks/auditPhase";
import styles from "../styles/AuditProjectPhases.module.css";
import SelectDropdown from "../../../common/ui/SelectDropdown";

const AuditProjectPhases: React.FC = () => {
  const { phases, selectedPhase, handlePhaseClick, getStatusColor, currentAuditStage } =
    usePhaseBreadcrumbs();

  return (
    <>
      <div className={styles.container}>
        {phases.map((phase, index) => {
          const statusColor = getStatusColor(phase);
          const isSelected = selectedPhase === phase.phaseName;

          return (
            <React.Fragment key={index}>
              <div
                className={styles.phaseContainer}
                onClick={() => handlePhaseClick(phase.phaseName)}
              >
                {/* Phase Number Circle */}
                <div
                  className={`${styles.phaseNumber} ${styles[statusColor]} ${
                    isSelected ? styles.selectedPhase : ""
                  }`}
                >
                  {/* {phase.id} */}
                </div>

                {/* Phase Title & Subtitle */}
                <div className="text-center">
                  <div
                    className={`${styles.phaseTitle} ${
                      isSelected ? styles.selectedTitle : styles.defaultTitle
                    }`}
                  >
                    {phase.title}
                  </div>
                </div>
              </div>

              {/* Connector Line */}
              {index < phases.length - 1 && (
                <div
                  className={`${styles.connector} ${
                    index < phase.id - 1 ? styles.completedConnector : ""
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
        <div className={styles.mobileContainer}>
          <SelectDropdown
            title="Project Phase"
            options={phases.map((phase) => phase.phaseName === "gapAndRemediation" ? "Gap" : phase.phaseName)}
            value={currentAuditStage=== "gapAndRemediation" ? "Gap" : currentAuditStage}
            disabled
            onChange={(event) => handlePhaseClick(event?.target.value)}
          />
        </div>
    </>
  );
};

export default AuditProjectPhases;
