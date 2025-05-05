import { Button, Stack } from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import {
  setStatusFilter,
  resetFilters,
} from "../../../redux/userManagementSlice";
import { ToggleButton, ToggleButtonGroup, Box } from "@mui/material";
import ListIcon from "@mui/icons-material/List";
import AppsIcon from "@mui/icons-material/Apps";
import { useDispatch, useSelector } from "react-redux";
import { setViewMode } from "../../../redux/userManagementSlice";
import { RootState } from "../../../redux/store";
import { AxiosInstance } from "axios";
import { getLookup } from "../../../api/lookup";
import { useEffect, useState } from "react";
import useAxios from "../../../api/useAxios";

const UserFilter = () => {
  const dispatch = useDispatch();
  const axiosInstance = useAxios();
  const { status } = useSelector((state: RootState) => state.userManagement);
  const viewMode = useSelector(
    (state: RootState) => state.userManagement.viewMode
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
        {/* Role Filter */}
        {/* <SelectDropdown
          value={role}
          onChange={(e) => dispatch(setRoleFilter(e.target.value))}
          options={["Admin", "User", "Manager"]}
          title="Role"
          isMultiple={true}
        /> */}

        {/* Status Filter */}
        <SelectDropdown
          value={status}
          onChange={(e) => {
            console.log('Selected status:', e.target.value);
            dispatch(setStatusFilter(e.target.value));
          }}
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

export default UserFilter;
