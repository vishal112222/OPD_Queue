import { Button, Stack } from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import {
  setStatusFilter,
  resetFilters,
  setRoleFilter,
  setUsersOnboarded,
  setSortOption,
} from "../../../redux/userManagementSlice";
import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import ListIcon from "@mui/icons-material/List";
import AppsIcon from "@mui/icons-material/Apps";
import { useDispatch, useSelector } from "react-redux";
import { setViewMode } from "../../../redux/userManagementSlice";
import { RootState } from "../../../redux/store";
import { getLookup } from "../../../api/lookup";
import { useEffect, useState, useCallback } from "react";
import useAxios from "../../../api/useAxios";
import SearchBar from "../../../common/ui/SearchBar";
import { createDebounce } from "../../../common/hooks/useDebouncedValue";
import { setSearchFilter, setSort } from "../../../redux/userManagementSlice";
import styles from "./UserFilter.module.css";

const UserFilter = () => {
  const dispatch = useDispatch();
  const axiosInstance = useAxios();
  const { status, roles } = useSelector(
    (state: RootState) => state.userManagement
  );
  const viewMode = useSelector(
    (state: RootState) => state.userManagement.viewMode
  );
  const [selectedTimeline, setSelectedTimeline] = useState<string>("");
  const search = useSelector((state: RootState) => state.userManagement.search);
  const [localSearchValue, setLocalSearchValue] = useState(search);
  const [statusOptions, setStatusOptions] = useState<string[]>([]);
  const [roleOptions, setRoleOptions] = useState<string[]>([]);
  const [timelineOptions, setTimelineOptions] = useState<string[]>([]);
  const debouncedSearch = useCallback(
    createDebounce((...args: unknown[]) => {
      const value = args[0] as string;
      dispatch(setSearchFilter(value));
    }, 1000),
    [dispatch]
  );
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalSearchValue(value);

    // Trigger debounced search - will only execute after 1 second of no typing
    debouncedSearch(value);
  };

  async function fetchData() {
    try {
      const categories = ["Status", "Role", "Date"];

      const responses = await Promise.all(
        categories.map((category) => getLookup(category, axiosInstance))
      );
      console.log(responses);

      setStatusOptions(responses[0]);
      setRoleOptions(responses[1]);
      setTimelineOptions(responses[2]);
    } catch (error) {
      console.error("Error fetching lookup data:", error);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  const handleUsersOnboarded = (value: string) => {
    setSelectedTimeline(value);
    let dateValue = "";

    if (value === "Last week") {
      dateValue = "lastWeek";
    } else if (value === "Last month") {
      dateValue = "lastMonth";
    } else if (value === "Last 6 months") {
      dateValue = "last6Months";
    }

    dispatch(setUsersOnboarded(dateValue));
  };

  const sortOption = useSelector(
    (state: RootState) => state.userManagement.sortOption
  );
  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{ mt: 5, alignItems: "center", justifyContent: "space-between" }}
    >
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        {/* SearchBar */}
        <div className={styles.searchBar}>
          <SearchBar
            className={styles.searchBar}
            value={localSearchValue}
            onChange={handleSearchChange}
          />
        </div>
        {/* Role Filter */}
        <SelectDropdown
          value={roles}
          onChange={(e) => dispatch(setRoleFilter(e.target.value))}
          options={roleOptions}
          title="Role"
        />

        {/* Status Filter */}
        <SelectDropdown
          value={status}
          onChange={(e) => {
            console.log("Selected status:", e.target.value);
            dispatch(setStatusFilter(e.target.value));
          }}
          options={statusOptions}
          title="Status"
          isMultiple={false}
        />

        {/* Users onboarded Filer*/}

        <SelectDropdown
          value={selectedTimeline}
          onChange={(e) => handleUsersOnboarded(e.target.value)}
          options={timelineOptions}
          title="Users onboarded"
        />

        {/* Clear Filters Button */}
        <Button
          variant="outlined"
          onClick={() => {
            dispatch(resetFilters());
            setSelectedTimeline("");
            setLocalSearchValue("");
          }}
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

      <div className={styles.sortWrapper}>
        <div className={styles.sortOption}>
          {viewMode === "grid" && (
            <SelectDropdown
              value={sortOption}
              title="Sort"
              onChange={(e) => {
                const selected = e.target.value;

                // 🔴 this makes the dropdown turn red
                dispatch(setSortOption(selected));

                // 🔽 apply sorting logic
                if (selected === "oldest") {
                  dispatch(setSort({ createDtTime: "asc" }));
                } else if (selected === "newest") {
                  dispatch(setSort({ createDtTime: "desc" }));
                } else if (selected === "name_asc") {
                  dispatch(setSort({ name: "asc" }));
                } else if (selected === "name_desc") {
                  dispatch(setSort({ name: "desc" }));
                }
              }}
              options={[
                { label: "↑ Oldest First", value: "oldest" },
                { label: "↓ Newest First", value: "newest" },
                { label: "A → Z (Project Name)", value: "name_asc" },
                { label: "Z → A (Project Name)", value: "name_desc" },
              ]}
            />
          )}
        </div>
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
              backgroundColor: viewMode === "list" ? "#d32f2f" : "#ffffff",
              color: viewMode === "list" ? "#fff" : "#000",
              "&:hover": {
                backgroundColor: "#c62828",
                color: "#fff",
              },
            }}
          >
            <ListIcon />
          </ToggleButton>

          {/* Grid View Button */}
          <ToggleButton
            value="grid"
            aria-label="Grid View"
            sx={{
              textTransform: "none",
              backgroundColor: viewMode === "grid" ? "#d32f2f" : "#ffffff",
              color: viewMode === "grid" ? "#fff" : "#000",
              "&:hover": {
                backgroundColor: "#c62828",
                color: "#fff",
              },
            }}
          >
            <AppsIcon />
          </ToggleButton>
        </ToggleButtonGroup>
      </div>
    </Stack>
  );
};

export default UserFilter;
