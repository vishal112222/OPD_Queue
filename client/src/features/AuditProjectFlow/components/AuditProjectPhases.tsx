import React from "react";
import usePhaseBreadcrumbs from "../hooks/useAuditProjectPhases";
import styles from "../styles/AuditProjectPhases.module.css";

const AuditProjectPhases: React.FC = () => {
  const { phases, selectedPhase, getStatusColor, handlePhaseClick } =
    usePhaseBreadcrumbs();

  return (
    <div className={styles.container}>
      {phases.map((phase, index) => {
        const isSelected = selectedPhase === phase.number;
        const backgroundColor = getStatusColor(phase);
        const isCompleted = backgroundColor === "#22c55e";
   
        return (
          <React.Fragment key={index}>
            <div
              className={styles.phaseContainer}
              onClick={() => handlePhaseClick(phase.number)}
            >
              {/* Phase Number Circle */}
              <div
                className={`${styles.phaseNumber} ${
                  isSelected ? styles.selectedPhase : ""
                }`}
                style={{
                  backgroundColor,
                  width: isSelected && !isCompleted ? "28px" : "24px",
                  height: isSelected && !isCompleted ? "28px" : "24px",
                }}
              >
                {phase.number}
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
                <div className={styles.subtitle}>
                  {phase.subtitle || "subtitle"}
                </div>
              </div>
            </div>

            {/* Connector Line */}
            {index < phases.length - 1 && (
              <div
                className={`${styles.connector} ${
                  index < selectedPhase - 1 ? styles.completedConnector : ""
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
