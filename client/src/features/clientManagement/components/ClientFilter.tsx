import { useEffect, useState } from "react";
import { Stack, Button, ToggleButtonGroup, ToggleButton } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../redux/store";
import {
  setClientStatusFilter,
  resetFilters,
  setViewMode,
  setOnboardingFilter,
  setIndustryFilter,
  setIndustrySizeFilter,
  setSortOption,
  setSort,
} from "../../../redux/clientManagementSlice";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import useAxios from "../../../api/useAxios";
import { getLookup } from "../../../api/lookup";
import styles from "./ClientFilter.module.css";
import SearchBar from "../../../common/ui/SearchBar";
import { useSearchFilter } from "../hooks/useSearchFilter";
import ListIcon from "@mui/icons-material/List";
import AppsIcon from "@mui/icons-material/Apps";

const ClientFilter = () => {
  const dispatch = useDispatch();
  const axiosInstance = useAxios();

  const { industry, industrySize, status, sortOption, viewMode } = useSelector(
    (state: RootState) => state.clientManagement
  );

  const [selectedTimeline, setSelectedTimeline] = useState("");
  const [industryOptions, setIndustryOptions] = useState<string[]>([]);
  const [industrySizeOptions, setIndustrySizeOptions] = useState<string[]>([]);
  const [statusOptions, setStatusOptions] = useState<string[]>([]);
  const [timelineOptions, setTimelineOptions] = useState<string[]>([]);

  const { localSearchValue, handleSearchChange, resetSearch } =
    useSearchFilter();

  useEffect(() => {
    async function fetchData() {
      try {
        const categories = ["Industry", "Size", "Date", "Status"];
        const responses = await Promise.all(
          categories.map((category) => getLookup(category, axiosInstance))
        );

        setIndustryOptions(responses[0]);
        setIndustrySizeOptions(responses[1]);
        setTimelineOptions(responses[2]);
        setStatusOptions(responses[3]);
      } catch (error) {
        console.error("Error fetching lookup data:", error);
      }
    }

    fetchData();
  }, [axiosInstance]);

  const handleOngoingClientsChange = (value: string) => {
    setSelectedTimeline(value);

    const mapping: Record<string, string> = {
      "Last week": "lastWeek",
      "Last month": "lastMonth",
      "Last 6 months": "last6Months",
    };

    dispatch(setOnboardingFilter(mapping[value] ?? ""));
  };

  const handleClearAll = () => {
    dispatch(resetFilters());
    setSelectedTimeline("");
    resetSearch();
  };

  return (
    <Stack direction="row" spacing={2} className={styles.container}>
      <Stack direction="row" spacing={2} className={styles.rowCenter}>
        {/* Search Bar */}
        <div className={styles.searchBar}>
          <SearchBar
            placeholder="Search Client Name"
            value={localSearchValue}
            onChange={handleSearchChange}
          />
        </div>

        <SelectDropdown
          value={industry}
          onChange={(e) => dispatch(setIndustryFilter(e.target.value))}
          options={industryOptions}
          title="Industry"
          isMultiple={false}
        />

        <SelectDropdown
          value={industrySize}
          onChange={(e) => dispatch(setIndustrySizeFilter(e.target.value))}
          options={industrySizeOptions}
          title="Industry Size"
        />

        <SelectDropdown
          value={selectedTimeline}
          onChange={(e) => handleOngoingClientsChange(e.target.value)}
          options={timelineOptions}
          title="Onboarding Date"
          isMultiple={false}
        />

        <SelectDropdown
          value={status}
          onChange={(e) => dispatch(setClientStatusFilter(e.target.value))}
          options={statusOptions}
          title="Status"
          isMultiple={false}
        />

        <Button
          variant="outlined"
          onClick={handleClearAll}
          className={styles.clearButton}
        >
          X Clear All
        </Button>
      </Stack>

      <div className={styles.toggleWrapper}>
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
                  dispatch(setSort({ clientName: "asc" }));
                } else if (selected === "name_desc") {
                  dispatch(setSort({ clientName: "desc" }));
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
          className={styles.toggleGroup}
        >
          {/* List View Button */}
          <ToggleButton
            value="list"
            aria-label="List View"
            className={`${styles.toggleBtn} ${
              viewMode === "list" ? styles.activeToggle : ""
            }`}
          >
            <ListIcon />
          </ToggleButton>

          {/* Grid View Button */}
          <ToggleButton
            value="grid"
            aria-label="Grid View"
            className={`${styles.toggleBtn} ${
              viewMode === "grid" ? styles.activeToggle : ""
            }`}
          >
            <AppsIcon />
          </ToggleButton>
        </ToggleButtonGroup>
      </div>
    </Stack>
  );
};

export default ClientFilter;
