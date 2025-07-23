import { useSelector, useDispatch } from "react-redux";
import {
  setSelectedPhase,
  selectSelectedPhase,
} from "../../../redux/phaseSlice";
import { setCurrentAuditStage } from "../../../redux/projectViewSlice";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { RootState, useAppSelector } from "../../../redux/store";

const phases = [
  {
    id: 1,
    phaseName: "preScoping",
    title: "Pre Scoping",
    subtitle: "32 questions",
    status: "Completed",
  },
  { id: 2, phaseName: "scoping", title: "Scoping", status: "Completed" },
  {
    id: 3,
    phaseName: "deviceIdentification",
    title: "Device Identification",
    status: "Initiated",
  },
  { id: 4, phaseName: "assessment", title: "Assessment", status: "Pending" },
  {
    id: 5,
    phaseName: "gapandRemediation",
    title: "Gap & Remediation",
    status: "Pending",
  },
  {
    id: 6,
    phaseName: "complianceReport",
    title: "Compliance Report",
    status: "Pending",
  },
];

const getStatusColor = (phase: { id: number; status: string }) => {
  const lastCompletedPhase = Math.max(
    ...phases.filter((p) => p.status === "Completed").map((p) => p.id)
  );

  if (phase.status === "Completed") return "#AFAFAF";
  if (phase.status === "Initiated") return "#AFAFAF";
  if (phase.id > lastCompletedPhase) return "#AFAFAF";

  return "#AFAFAF";
};

const usePhaseBreadcrumbs = () => {
  const dispatch = useDispatch();
  const selectedPhase = useSelector(selectSelectedPhase);
  const navigate = useNavigate();
  const selectedProject = useAppSelector(
    (state: RootState) => state.projectView.selectedProject
  );
  useEffect(() => {
    if (selectedProject?.currentAuditStage) {
      dispatch(setSelectedPhase(selectedProject?.currentAuditStage));
    }
  }, []);
  const handlePhaseClick = (phaseName: string) => {
    dispatch(setSelectedPhase(phaseName));
    dispatch(setCurrentAuditStage(phaseName));
    navigate("/landing/ProjectView");
  };

  return {
    phases,
    selectedPhase,
    getStatusColor,
    handlePhaseClick,
  };
};

export default usePhaseBreadcrumbs;
