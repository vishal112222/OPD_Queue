import { useSelector, useDispatch } from "react-redux";
import { setSelectedPhase, selectSelectedPhase } from "../../../redux/phaseSlice";

const phases = [
  { number: 1, title: "Sales Scoping", subtitle: "32 questions", status: "Completed" },
  { number: 2, title: "Scoping", status: "Completed" },
  { number: 3, title: "Device Identification", status: "Initiated" },
  { number: 4, title: "Assessment", status: "Pending" },
  { number: 5, title: "Gap & Remediation", status: "Pending" },
  { number: 6, title: "Compliance Report", status: "Pending" },
];

const getStatusColor = (phase: { number: number; status: string }) => {
  const lastCompletedPhase = Math.max(
    ...phases.filter((p) => p.status === "Completed").map((p) => p.number),
    0
  );

  if (phase.status === "Completed") return "#22c55e";
  if (phase.status === "Initiated") return "#fbbf24";
  if (phase.number > lastCompletedPhase) return "#6b7280";

  return "#6b7280";
};

const usePhaseBreadcrumbs = () => {
  const dispatch = useDispatch();
  const selectedPhase = useSelector(selectSelectedPhase);

  const handlePhaseClick = (phaseNumber: number) => {
    dispatch(setSelectedPhase(phaseNumber));
  };

  return {
    phases,
    selectedPhase,
    getStatusColor,
    handlePhaseClick,
  };
};

export default usePhaseBreadcrumbs;
