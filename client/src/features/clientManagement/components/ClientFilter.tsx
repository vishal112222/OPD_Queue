import { useEffect, useState } from "react";
import { Stack, Box, Button } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../redux/store";
import {
  setClientStatusFilter,
  resetFilters,
  setViewMode,
  setOnboardingFilter,
  setIndustryFilter,
  setIndustrySizeFilter,
} from "../../../redux/clientManagementSlice";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import useAxios from "../../../api/useAxios";
import { getLookup } from "../../../api/lookup";
import styles from "../styles/ClientManagement.module.css";
import ToggleViewSwitch from "../../../common/ui/ToggleSwitch";
import SearchBar from "../../../common/ui/SearchBar";
import { useSearchFilter } from "../hooks/useSearchFilter";

const ClientFilter = () => {
  const dispatch = useDispatch();
  const axiosInstance = useAxios();

  const { industry, industrySize, status } = useSelector(
    (state: RootState) => state.clientManagement
  );
  const viewMode = useSelector(
    (state: RootState) => state.clientManagement.viewMode
  );

  const [selectedTimeline, setSelectedTimeline] = useState<string>("");
  const [industryOptions, setIndustryOptions] = useState<string[]>([]);
  const [industrySizeOptions, setIndustrySizeOptions] = useState<string[]>([]);
  const [statusOptions, setStatusOptions] = useState<string[]>([]);
  const [timelineOptions, setTimelineOptions] = useState<string[]>([]);

  const { localSearchValue, handleSearchChange, resetSearch } = useSearchFilter();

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
    let dateValue = "";

    if (value === "Last week") dateValue = "lastWeek";
    else if (value === "Last month") dateValue = "lastMonth";
    else if (value === "Last 6 months") dateValue = "last6Months";

    dispatch(setOnboardingFilter(dateValue));
  };


return (
  <Stack
    direction="row"
    spacing={2}
    className={styles.filterContainer}
  >
    {/* Search Bar */}
    <div className={styles.searchBar}>
      <SearchBar
        placeholder="Search Client Name"
        value={localSearchValue}
        onChange={handleSearchChange}
      />
    </div>

    {/* Filters */}
    <Stack direction="row" spacing={2} className={styles.filterOptions}>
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
      <div className={styles.parentContainer}>
      <Button
        variant="outlined"
        onClick={() => {
          dispatch(resetFilters());
          setSelectedTimeline("");
          resetSearch();
        }}
        className={styles.clearButton}
      ><span className={styles.clearbuttonText}>
        X Clear All</span>
      </Button></div>
    </Stack>

    {/* Toggle View */}
    <Box className={styles.toggleViewContainer}>
      <ToggleViewSwitch
        value={viewMode}
        onChange={(newView) => dispatch(setViewMode(newView))}
      />
    </Box>
  </Stack>
);
};

export default ClientFilter;
