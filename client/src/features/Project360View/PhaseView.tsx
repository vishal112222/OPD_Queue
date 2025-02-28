import React from "react";
import usePhaseView from "./hooks/usePhaseView";
import styles from "./styles/PV360.module.css";

const PhaseView: React.FC = () => {
  const { PhaseComponent } = usePhaseView();

  return (
    <div className={styles.phaseView}>
      <PhaseComponent />
    </div>
  );
};

export default PhaseView;
