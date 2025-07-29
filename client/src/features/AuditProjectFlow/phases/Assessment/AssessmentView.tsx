import { AppBar } from "@mui/material";
import RequirementAssessment from "./components/RequirementAssessment";
import StakeholderAssessment from "./components/StakeholderAssessment";
import DeviceAssessment from "./components/DeviceAssessment";
import { useSelector, useDispatch } from "react-redux";
import { selectSortBy, setSortBy, resetControlFinding, clearAllSubReqs, setSelectedReq, setSelectedControl, setDrawerOpen, setSidebarOpen, setTableLoading } from "../../../../redux/assessmentSlice";
import { useEffect, useRef } from "react";
import { RootState } from "../../../../redux/store";
import useAssessment from "./useAssessmentView";

const AssessmentView = () => {
  const sortBy = useSelector(selectSortBy);
  const dispatch = useDispatch();
  const selectedProject = useSelector((state: RootState) => state.projectView.selectedProject);
  const prevProjectId = useRef<string | null>(null);
  // Remove unused setSelectedReq and assessmentDispatch
  // const { setSelectedReq, reqConfig, dispatch: assessmentDispatch } = useAssessment();
  const { reqConfig } = useAssessment();
  const {
    selectedControlNoGap,
    selectedSubReqNoGap,
    selectedReqNoGap,
    selectedAEInternalAssessorGap,
    ActiveFilter,
  } = useSelector((state: RootState) => state.gapsRemediation);

  // Clear assessment state when project changes
  useEffect(() => {
    if (!selectedProject?._id) return;
    if (prevProjectId.current && prevProjectId.current !== selectedProject._id) {
      dispatch(resetControlFinding());
      dispatch(clearAllSubReqs());
      dispatch(setSelectedReq("Req-1"));
      dispatch(setSelectedControl({ title: "" })); // Fix: pass empty control object
      dispatch(setSortBy("Requirement"));
      dispatch(setDrawerOpen(false));
      dispatch(setSidebarOpen(true));
      dispatch(setTableLoading(false));
      // Add any other resets here if needed
    }
    prevProjectId.current = selectedProject._id;
  }, [selectedProject?._id, dispatch]);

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
      // setSelectedReq(reqNo); // removed unused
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
