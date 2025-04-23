import React from "react"; 
import { useSelector } from "react-redux";
import SalesScopingView from "../phases/SalesScoping/SalesScopingView";
import ScopingView from "../phases/Scoping/ScopingView";
import DeviceIdentificationView from "../phases/DeviceIdentification/DeviceIdentificationView";
import AssessmentView from "../phases/Assessment/AssessmentView";
import GapAndRemediationView from "../phases/GapAndRemediation/GapAndRemediationView";
import ComplianceReportView from "../phases/ComplianceReport/ComplianceReportView";
import { RootState } from "../../../redux/store";
const usePhaseView = () => {
  
  const phaseComponents: Record<string, React.ComponentType> = {
    "preScoping": SalesScopingView,
    "scoping": ScopingView,
    "deviceIdentification": DeviceIdentificationView,
    "assessment": AssessmentView,
    "gapandRemediation": GapAndRemediationView,
    "complianceReport": ComplianceReportView
  };
  
  const selectedProject = useSelector((state: RootState) => state.projectView.selectedProject);
  const PhaseComponent = phaseComponents[selectedProject?.currentAuditStage ?? ""] || (() => React.createElement("div", null, "No phase selected"));
  console.log("Selected Project:", selectedProject);
  return { PhaseComponent };
};

export default usePhaseView;