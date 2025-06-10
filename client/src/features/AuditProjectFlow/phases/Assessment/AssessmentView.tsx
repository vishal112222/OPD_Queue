import {
  AppBar,
  Toolbar,
  InputAdornment,
  OutlinedInput,
  FormControl,
  Typography,
  Select,
  MenuItem,
  TextField,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import RequirementAssessment from "./components/RequirementAssessment";
import StakeholderAssessment from "./components/StakeholderAssessment";
import DeviceAssessment from "./components/DeviceAssessment";
import useAssessmentView from "./useAssessmentView";
import PrimaryButton from "../../../../common/ui/PrimaryButton";

const AssessmentView = () => {
  const { sortBy, changeSortBy } = useAssessmentView();

  return (
    <div>
      <AppBar
        position="static"
        elevation={0}
        sx={{ bgcolor: "transparent", color: "black"}}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <FormControl variant="outlined" sx={{ minWidth: 160 }}>
              <Select
                value={sortBy}
                onChange={(e) => changeSortBy(e.target.value)}
                labelId="sort-select-label"
                id="sort-select"
                input={
                  <OutlinedInput
                    startAdornment={
                      <InputAdornment position="start">Sort by:</InputAdornment>
                    }
                  />
                }
                sx={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "24px",
                  height: "40px",
                }}
              >
                <MenuItem value="Device">
                  <Typography>Device</Typography>
                </MenuItem>
                <MenuItem value="AE Internal Assessors">
                  <Typography>AE Internal Assessors</Typography>
                </MenuItem>
                <MenuItem value="Requirement">
                  <Typography>Requirement</Typography>
                </MenuItem>
              </Select>
            </FormControl>

            <TextField
              variant="outlined"
              placeholder="Search..."
              size="small"
              sx={{
                width: "200px",
                backgroundColor: "#FFFFFF",
                borderRadius: "24px",
                "& .MuiOutlinedInput-root": {
                  borderRadius: "24px",
                  boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
                },
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <SearchIcon style={{ color: "#757575" }} />
                  </InputAdornment>
                ),
              }}
            />
            <PrimaryButton
                  children={"Send Gap Report"}
                  onClick={() => {}}
                />
          </div>
        </Toolbar>
      </AppBar>

      {sortBy === "Device" && <DeviceAssessment />}
      {sortBy === "AE Internal Assessors" && <StakeholderAssessment />}
      {sortBy === "Requirement" && <RequirementAssessment />}
    </div>
  );
};

export default AssessmentView;
