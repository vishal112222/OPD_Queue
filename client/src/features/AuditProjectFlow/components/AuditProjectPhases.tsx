import React from "react";
import usePhaseBreadcrumbs from "../hooks/useAuditProjectPhases";
import styles from "../styles/AuditProjectPhases.module.css";

const AuditProjectPhases: React.FC = () => {
  const { phases, selectedPhase, getStatusColor, handlePhaseClick } =
    usePhaseBreadcrumbs();

  return (
    <div className={styles.container}>
      {phases.map((phase, index) => {
        const isSelected = selectedPhase === phase.phaseName;
        const backgroundColor = getStatusColor(phase);
        const isCompleted = backgroundColor === "#4b5563";
   
        return (
          <React.Fragment key={index}>
            <div
              className={styles.phaseContainer}
              onClick={() => handlePhaseClick(phase.phaseName)}
            >
              {/* Phase Number Circle */}
              <div
                className={`${styles.phaseNumber} ${
                  isSelected ? styles.selectedPhase : ""
                }`}
                style={{
                  backgroundColor,
                  width: isSelected && !isCompleted ? "22px" : "22px",
                  height: isSelected && !isCompleted ? "22px" : "22px",
                }}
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
  );
};

export default AuditProjectPhases;
