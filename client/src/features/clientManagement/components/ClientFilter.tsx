import {
  Stack,
  Box,
  Button,
  ToggleButtonGroup,
  ToggleButton,
} from "@mui/material";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import {
  setClientStatusFilter,
  resetFilters,
  setViewMode,
} from "../../../redux/clientManagementSlice";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import { useDispatch } from "react-redux";
import ListIcon from "@mui/icons-material/List";
import AppsIcon from "@mui/icons-material/Apps";
import { useEffect, useState } from "react";
import useAxios from "../../../api/useAxios";
import { AxiosInstance } from "axios";
import { getLookup } from "../../../api/lookup";

const ClientFilter = () => {
  const dispatch = useDispatch();
  const axiosInstance = useAxios()
  const { status } = useSelector((state: RootState) => state.clientManagement);
  const viewMode = useSelector(
    (state: RootState) => state.clientManagement.viewMode
  );
  const [statusOptions, setStatusOptions] = useState<string[]>([])
  
        const fetchStatus = async (axiosInstance: AxiosInstance) => {
          try {
            const formattedOptions = await getLookup("Status", axiosInstance);
            setStatusOptions(formattedOptions);
          } catch (error) {
            console.log("Error fetching CreateUserRole options", error);
          }
        };
    useEffect(() => {
      fetchStatus(axiosInstance);
    }, []);

  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{ mt: 5, alignItems: "center", justifyContent: "space-between" }}
    >
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        {/* Status Filter */}
        <SelectDropdown
          value={status}
          onChange={(e) => dispatch(setClientStatusFilter(e.target.value))}
          options={statusOptions}
          title="Status"
          isMultiple={false}
        />

        {/* Clear Filters Button */}
        <Button
          variant="outlined"
          onClick={() => dispatch(resetFilters())}
          sx={{
            border: "none",
            fontSize: "13px",
            color: "black",
            borderRadius: "50px",
          }}
        >
          Clear all
        </Button>
      </Stack>

      <Box>
        <ToggleButtonGroup
          value={viewMode}
          exclusive
          onChange={(_, newView) => {
            if (newView !== null) {
              console.log("View Mode Changed to: ", newView);
              dispatch(setViewMode(newView));
            }
          }}
          aria-label="View Mode Toggle"
          sx={{
            borderRadius: "24px",
            backgroundColor: "#f5f5f5",
            boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
            height: "40px",
          }}
        >
          {/* List View Button */}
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

          {/* Grid View Button */}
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

export default ClientFilter;
