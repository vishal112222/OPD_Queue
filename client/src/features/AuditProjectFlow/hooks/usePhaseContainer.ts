import React from "react"; // Ensure React is imported
import { useSelector } from "react-redux";
import { selectSelectedPhase } from "../../../redux/phaseSlice";
import SalesScopingView from "../phases/SalesScoping/SalesScopingView";
import ScopingView from "../phases/Scoping/ScopingView";
import DeviceIdentificationView from "../phases/DeviceIdentification/DeviceIdentificationView";
// import AssessmentView from "../phases/Assessment/AssessmentView";
import GapAndRemediationView from "../phases/GapAndRemediation/GapAndRemediationView";
import ComplianceReportView from "../phases/ComplianceReport/ComplianceReportView";
const usePhaseView = () => {
  const selectedPhase = useSelector(selectSelectedPhase) as number;
  
  const phaseComponents: Record<number, React.ComponentType> = {
    1: SalesScopingView,
    2: ScopingView,
    3: DeviceIdentificationView,
    // 4: AssessmentView,
    5: GapAndRemediationView,
    6: ComplianceReportView
  
  };
  
  // Use the selected phase component or fallback
  const PhaseComponent = phaseComponents[selectedPhase] || (() => React.createElement("div", null, "No phase selected"));
  
  return { PhaseComponent };
};

export default usePhaseView;