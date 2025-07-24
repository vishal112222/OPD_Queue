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
  const selectedPhase = useSelector((state: RootState) => state.phase.selectedPhase);
  const PhaseComponent = phaseComponents[selectedPhase ?? ""] || (() => React.createElement("div", null, "No phase selected"));
  useEffect(() => {
    if (
      ["preScoping", "scoping", "deviceIdentification"].includes(selectedPhase)
    ) {
      dispatch(setIsDetailsOpen(true));
    } else {
      dispatch(setIsDetailsOpen(false));
    }
  }, [selectedPhase, dispatch]);


  return { PhaseComponent};
};

export default usePhaseView;