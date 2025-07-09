import React, { useEffect } from "react"; 
import { useDispatch, useSelector } from "react-redux";
import SalesScopingView from "../phases/SalesScoping/SalesScopingView";
import ScopingView from "../phases/Scoping/ScopingView";
import DeviceIdentificationView from "../phases/DeviceIdentification/DeviceIdentificationView";
import AssessmentView from "../phases/Assessment/AssessmentView";
import GapAndRemediationView from "../phases/GapAndRemediation/GapAndRemediationView";
import ComplianceReportView from "../phases/ComplianceReport/ComplianceReportView";
import { RootState } from "../../../redux/store";
import { setIsDetailsOpen } from "../../../redux/projectViewSlice";
import GapManagementComponent from "../phases/GapAndRemediation/components/GapManagementComponent";
const usePhaseView = () => {
  
  const phaseComponents: Record<string, React.ComponentType> = {
    "preScoping": SalesScopingView,
    "scoping": ScopingView,
    "deviceIdentification": DeviceIdentificationView,
    "assessment": AssessmentView,
    "gapandRemediation": GapAndRemediationView,
    "complianceReport": ComplianceReportView,
    "GapManagementComponent": GapManagementComponent
  };

  const dispatch = useDispatch()

  const selectedProject = useSelector((state: RootState) => state.projectView.selectedProject);
  const currentPhase = selectedProject?.currentAuditStage ?? "";
  const PhaseComponent = phaseComponents[selectedProject?.currentAuditStage ?? ""] || (() => React.createElement("div", null, "No phase selected"));
  useEffect(() => {
    if (
      ["preScoping", "scoping", "deviceIdentification"].includes(currentPhase)
    ) {
      dispatch(setIsDetailsOpen(true));
    } else {
      dispatch(setIsDetailsOpen(false));
    }
  }, [currentPhase, dispatch]);


  return { PhaseComponent};
};

export default usePhaseView;