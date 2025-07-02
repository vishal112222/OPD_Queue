import {
  AppBar,
} from "@mui/material";
import RequirementAssessment from "./components/RequirementAssessment";
import StakeholderAssessment from "./components/StakeholderAssessment";
import DeviceAssessment from "./components/DeviceAssessment";
import { useSelector } from "react-redux";
import { selectSortBy } from "../../../../redux/assessmentSlice";

const AssessmentView = () => {
  const sortBy = useSelector(selectSortBy);

  return (
    <div>
      <AppBar
        position="static"
        elevation={0}
        sx={{ bgcolor: "transparent", color: "black"}}
      >
      </AppBar>
      {sortBy === "Device" && <DeviceAssessment />}
      {sortBy === "AE Internal Assessors" && <StakeholderAssessment />}
      {sortBy === "Requirement" && <RequirementAssessment />}
    </div>
  );
};

export default AssessmentView;
