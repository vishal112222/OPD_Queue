import { AppBar } from "@mui/material";
import RequirementAssessment from "./components/RequirementAssessment";
import StakeholderAssessment from "./components/StakeholderAssessment";
import DeviceAssessment from "./components/DeviceAssessment";
import { useSelector } from "react-redux";
import { selectSortBy, setSortBy } from "../../../../redux/assessmentSlice";
import { useEffect } from "react";
import { RootState } from "../../../../redux/store";
import useAssessment from "./useAssessmentView";

const AssessmentView = () => {
  const sortBy = useSelector(selectSortBy);
  const {
    setSelectedReq,
    reqConfig,
    dispatch,
  } = useAssessment();
  const {
    selectedControlNoGap,
    selectedSubReqNoGap,
    selectedReqNoGap,
    selectedAEInternalAssessorGap,
    ActiveFilter,
  } = useSelector((state: RootState) => state.gapsRemediation);

  useEffect(() => {
    const reqNo = selectedReqNoGap;
    const controlNo = selectedControlNoGap;
    const subControlId = selectedSubReqNoGap;
    const selectedAEInternalAssessor = selectedAEInternalAssessorGap;

    if (!reqNo || !controlNo || !subControlId || !selectedAEInternalAssessor)
      return;

    if (ActiveFilter?.value === "Stakeholder" && selectedAEInternalAssessor) {
      dispatch(setSortBy("AE Internal Assessors"));

    } else if (
      [
        "Asset",
        "Firewall",
        "Router",
        "Switch",
        "Database",
        "Cloud Network",
        "Server Hardening",
      ].includes(ActiveFilter?.value)
    ) {
      dispatch(setSortBy("Device"));
    } else if (ActiveFilter?.value === "Requirement") {
      dispatch(setSortBy("Requirement"));
    
    } else {
      dispatch(setSortBy("Requirement"));
      setSelectedReq(reqNo);
    }
  
  }, [
    selectedReqNoGap,
    selectedControlNoGap,
    selectedSubReqNoGap,
    ActiveFilter,
    selectedAEInternalAssessorGap,
    dispatch,
    reqConfig,
  ]);

  return (
    <div>
      <AppBar
        position="static"
        elevation={0}
        sx={{ bgcolor: "transparent", color: "black" }}
      ></AppBar>
      {sortBy === "Device" && <DeviceAssessment />}
      {sortBy === "AE Internal Assessors" && <StakeholderAssessment />}
      {sortBy === "Requirement" && <RequirementAssessment />}
    </div>
  );
};

export default AssessmentView;
