import React from "react"; // Ensure React is imported
import { useSelector } from "react-redux";
import { selectSelectedPhase } from "../../../redux/phaseSlice";
import SalesScopingView from "../phases/SalesScoping/SalesScopingView";

const usePhaseView = () => {
  const selectedPhase = useSelector(selectSelectedPhase) as number;
  
  const phaseComponents: Record<number, React.ComponentType> = {
    1: SalesScopingView,
  };
  
  // Use the selected phase component or fallback
  const PhaseComponent = phaseComponents[selectedPhase] || (() => React.createElement("div", null, "No phase selected"));
  
  return { PhaseComponent };
};

export default usePhaseView;