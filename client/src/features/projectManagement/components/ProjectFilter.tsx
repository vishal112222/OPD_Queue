import {
  Stack,
  Button,
  Box,
  ToggleButtonGroup,
  ToggleButton,
} from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { AlignJustify } from "lucide-react";
import WindowIcon from '@mui/icons-material/Window';

import {
  resetProjectFilters,
  setProjectStatusFilter,
  setViewMode,
  setProjectStageFilter,
  setOngoingProjectsFilter,
  setQsaFilter,
  setSort,
  setSortOption,
} from "../../../redux/projectManagementSlice";
import styles from "./ProjectFilter.module.css";
import { useCallback, useEffect, useState } from "react";
import { getUserByRole } from "../../../api/user";
import useAxios from "../../../api/useAxios";
import { User } from "../../../redux/userManagementSlice";
import { getLookup } from "../../../api/lookup";

import SearchBar from "../../../common/ui/SearchBar";
import { createDebounce } from "../../../common/hooks/useDebouncedValue";
import { setSearchFilter } from "../../../redux/projectManagementSlice";

const calculateDateRanges = () => {
  const now = new Date();
  return {
    lastWeek: new Date(now.setDate(now.getDate() - 7)).toISOString(),
    lastMonth: new Date(now.setMonth(now.getMonth() - 1)).toISOString(),
    lastSixMonths: new Date(now.setMonth(now.getMonth() - 6)).toISOString(),
  };
};

const ProjectFilter = () => {
  const dispatch = useDispatch();
  const search = useSelector(
    (state: RootState) => state.projectManagement.search
  );
  const [localSearchValue, setLocalSearchValue] = useState(search);

  const { projectStatus, projectStage, viewMode, qsa , sortOption } = useSelector(
    (state: RootState) => state.projectManagement
  );

  const [selectedTimeline, setSelectedTimeline] = useState<string>("");

  const dateRanges = calculateDateRanges();
  const handleOngoingProjectsChange = (value: string) => {
    setSelectedTimeline(value);
    let dateValue = "";

    if (value === "Last week") dateValue = dateRanges.lastWeek;
    else if (value === "Last month") dateValue = dateRanges.lastMonth;
    else if (value === "Last 6 months") dateValue = dateRanges.lastSixMonths;

    dispatch(setOngoingProjectsFilter(dateValue));
  };

  const axiosInstance = useAxios();
  const [QSA, setQSA] = useState<string[]>([]);
  const [projectStatusOptions, setProjectStatusOptions] = useState<string[]>(
    []
  );
  const [projectStageOptions, setProjectStageOptions] = useState<string[]>([]);
  const [timelineOption, setTimelineOptions] = useState<string[]>([]);

  const fetchQSA = async () => {
    try {
      const qsaUsers = await getUserByRole(axiosInstance, "QSA");
      const qsaValues = qsaUsers.map((user: User) => ({
        label: `${user.name} (${user.email})`,
        value: user.id,
      }));
      setQSA(qsaValues);
    } catch (error) {
      console.error("Error fetching QSA:", error);
    }
  };

  useEffect(() => {
    fetchQSA();
    async function fetchData() {
      try {
        const categories = ["ProjectStatus", "ProjectStage", "Date"];
        const responses = await Promise.all(
          categories.map((cat) => getLookup(cat, axiosInstance))
        );
        setProjectStatusOptions(responses[0]);
        setProjectStageOptions(responses[1]);
        setTimelineOptions(responses[2]);
      } catch (error) {
        console.error("Error fetching lookup data:", error);
      }
    }

    fetchData();

    return () => {
      dispatch(resetProjectFilters());
    };
  }, [axiosInstance]);

  const debouncedSearch = useCallback(
    createDebounce((...args: unknown[]) => {
      dispatch(setSearchFilter(args[0] as string));
    }, 1000),
    [dispatch]
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalSearchValue(value);
    debouncedSearch(value);
  };

  return (
    <Stack direction="row" spacing={2} className={styles.container}>
      <Stack direction="row" spacing={2} className={styles.rowCenter}>
        <div className={styles.searchBar}>
          <SearchBar
            value={localSearchValue}
            onChange={handleSearchChange}
            placeholder="Search Project Name"
          />
        </div>

        <SelectDropdown
          value={projectStage}
          onChange={(e) => dispatch(setProjectStageFilter(e.target.value))}
          options={projectStageOptions}
          title="Project Stage"
        />

        <SelectDropdown
          value={selectedTimeline}
          onChange={(e) => handleOngoingProjectsChange(e.target.value)}
          options={timelineOption}
          title="Ongoing Projects"
        />

        <SelectDropdown
          value={qsa}
          onChange={(e) => dispatch(setQsaFilter(e.target.value))}
          options={QSA}
          title="QSA"
        />

        <SelectDropdown
          value={projectStatus}
          onChange={(e) => dispatch(setProjectStatusFilter(e.target.value))}
          options={projectStatusOptions}
          title="Status"
        />

        <Button
          variant="outlined"
          onClick={() => {
            setLocalSearchValue("");
            dispatch(resetProjectFilters());
            setSelectedTimeline("");
          }}
          className={styles.clearButton}
        >
          X Clear all
        </Button>
      </Stack>

      {/* RIGHT SIDE VIEW TOGGLE */}
      <Box className={styles.toggleWrapper}>
        <div className={styles.sortOption}>
          {viewMode == "grid" && (
            <SelectDropdown
              value={sortOption}
              title="Sort"
              onChange={(e) => {
                const selected = e.target.value;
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
            if (newView !== null) dispatch(setViewMode(newView));
          }}
          aria-label="View Mode Toggle"
          className={styles.toggleGroup}
        >
          <ToggleButton
            value="list"
            aria-label="List View"
            className={`${styles.toggleBtn} ${
              viewMode === "list" ? styles.activeToggle : ""
            }`}
          >
             <AlignJustify className={styles.icon} />
          </ToggleButton>

          <ToggleButton
            value="grid"
            aria-label="Grid View"
            className={`${styles.toggleBtn} ${
              viewMode === "grid" ? styles.activeToggle : ""
            }`}
          >
            <WindowIcon className={styles.icon} />
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
    </Stack>
  );
};

export default ProjectFilter;
