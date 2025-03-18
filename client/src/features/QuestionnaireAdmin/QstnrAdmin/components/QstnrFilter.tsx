import ListIcon from "@mui/icons-material/List";
import AppsIcon from "@mui/icons-material/Apps";
import {
  Stack,
  Button,
  ToggleButton,
  ToggleButtonGroup,
  Box,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import SelectDropdown from "../../../../common/ui/SelectDropdown";
import { useQstnrAdmin } from "../useQstnrAdmin";
import dayjs from "dayjs";


const QstnrFilter = () => {
  const { filters, updateFilter, clearFilters, handleViewChange, viewMode } =
    useQstnrAdmin();

  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{ mt: 5, alignItems: "center", justifyContent: "space-between" }}
    >
      {/* Left side - Filters + Clear Button */}
      <Box sx={{ display: "flex", gap: 2 }}>
        <SelectDropdown
          value={filters.Phase}
          onChange={(e) => updateFilter("Phase", e.target.value)}
          options={["Scoping", "Assessment", "Pre-assessment"]}
          title="Questionnaire Type"
        />
        <SelectDropdown
          value={filters.industry}
          onChange={(e) => updateFilter("industry", e.target.value)}
          options={["Finance", "Healthcare", "Education"]}
          title="Industry"
        />
        <SelectDropdown
          value={filters.industrySize}
          onChange={(e) => updateFilter("industrySize", e.target.value)}
          options={["Large", "Medium", "Small"]}
          title="Industry Size"
        />
        <SelectDropdown
          value={filters.compliance}
          onChange={(e) => updateFilter("compliance", e.target.value)}
          options={["PCI DSS", "HIPAA", "FERPA"]}
          title="Compliance"
        />
      
        <LocalizationProvider dateAdapter={AdapterDayjs} >
          <DatePicker
          sx={{ width: "200px" ,height: "40px",bgcolor: "white" ,borderRadius: "24px"}}
            label="Date Published"
            value={filters.datePublished ? dayjs(filters.datePublished) : null}
            onChange={(newDate) => updateFilter("datePublished", newDate ? newDate.toISOString() : "")}
            slotProps={{
              textField: {
                variant: "outlined"
              }
            }}
          />
        </LocalizationProvider>
        <SelectDropdown
          value={filters.status}
          onChange={(e) => updateFilter("status", e.target.value)}
          options={["Active", "Inactive", "Draft"]}
          title="Status"
        />

        <Button
          variant="outlined"
          onClick={clearFilters}
          sx={{
            border: "none",
            fontSize: "13px",
            color: "black",
            borderRadius: "50px",
          }}
        >
          Clear all
        </Button>
      </Box>

      <Box>
        <ToggleButtonGroup
          value={viewMode}
          exclusive
          onChange={handleViewChange}
          aria-label="View Mode Toggle"
          sx={{
            borderRadius: "24px",
            backgroundColor: "#f5f5f5",
            boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
            height: "40px",
          }}
        >
          <ToggleButton
            value="list"
            aria-label="List View"
            sx={{
              textTransform: "none",
              borderRadius: "24px 0 0 24px",
              backgroundColor: viewMode === "list" ? "#d32f2f" : "#ffffff",
              color: viewMode === "list" ? "#fff" : "#000",
              "&:hover": {
                backgroundColor: "#c62828",
                color: "#fff",
              },
            }}
          >
            <ListIcon />
            List
          </ToggleButton>
          <ToggleButton
            value="grid"
            aria-label="Grid View"
            sx={{
              textTransform: "none",
              borderRadius: "0 24px 24px 0",
              backgroundColor: viewMode === "grid" ? "#d32f2f" : "#ffffff",
              color: viewMode === "grid" ? "#fff" : "#000",
              "&:hover": {
                backgroundColor: "#c62828",
                color: "#fff",
              },
            }}
          >
            <AppsIcon />
            Grid
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
    </Stack>
  );
};

export default QstnrFilter;
