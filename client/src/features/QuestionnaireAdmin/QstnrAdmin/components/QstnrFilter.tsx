import { useEffect } from "react";
import { Stack, Button } from "@mui/material";
import SelectDropdown from "../../../../common/ui/SelectDropdown";
import { useQstnrAdmin } from "../useQstnrAdmin";
import { getLookup } from "../../../../api/lookup";
import useAxios from "../../../../api/useAxios";
import ToggleViewSwitch from "../../../../common/ui/ToggleSwitch";
import { setViewMode } from "../../../../redux/userManagementSlice";
import { useDispatch } from "react-redux";
import { useSearchFilter } from "../../../clientManagement/hooks/useSearchFilter";
import SearchBar from "../../../../common/ui/SearchBar";
import styles from "../QstnrAdmin.module.css"
import DateDropdown from "../../../../common/ui/DateDropdown";

const QstnrFilter = () => {
  const {
    filters,
    updateFilter,
    clearFilters,
    viewMode,
    questionnaireTypeOptions,
    setQuestionnaireTypeOptions,
    industryOptions,
    setIndustryOptions,
    industrySizeOptions,
    setIndustrySizeOptions,
    complianceOptions,
    setComplianceOptions,
    statusOptions,
    setStatusOptions,
  } = useQstnrAdmin();

  const axiosInstance = useAxios();
  const dispatch = useDispatch();

  const { localSearchValue, handleSearchChange } = useSearchFilter();

  useEffect(() => {
    async function fetchData() {
      try {
        const categories = [
          "QuestionnaireType",
          "Industry",
          "Size",
          "ComplianceType",
          "QstnrStatus",
        ];
        const responses = await Promise.all(
          categories.map((category) => getLookup(category, axiosInstance))
        );
        setQuestionnaireTypeOptions(responses[0]);
        setIndustryOptions(responses[1]);
        setIndustrySizeOptions(responses[2]);
        setComplianceOptions(responses[3]);
        setStatusOptions(responses[4]);
      } catch (error) {
        console.error("Error fetching lookup data:", error);
      }
    }
    fetchData();
  }, [axiosInstance]);

  

  return (
  <Stack className={styles.filtersContainer} spacing={1.5}>
    

    <div className={styles.searchBarRow}>
      <div>
  <SearchBar
    value={localSearchValue}
    onChange={handleSearchChange}
    className={styles.searchBar}
  /></div>

  <div className={styles.toggleWrapper}>
    <ToggleViewSwitch
      value={viewMode}
      onChange={(newView) => dispatch(setViewMode(newView))}
    />
  </div>
</div>


    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      className={styles.filtersRow}
    >
      {/* LEFT SIDE FILTERS */}
      <Stack direction="row"  className={styles.filterOptions}>
        <SelectDropdown
          value={filters.Phase}
          onChange={(e) => updateFilter("Phase", e.target.value)}
          options={questionnaireTypeOptions}
          title="Questionnaire Type"
        />

        <SelectDropdown
          value={filters.industry}
          onChange={(e) => updateFilter("industry", e.target.value)}
          options={industryOptions}
          title="Industry"
        />

        <SelectDropdown
          value={filters.industrySize}
          onChange={(e) => updateFilter("industrySize", e.target.value)}
          options={industrySizeOptions}
          title="Industry Size"
        />

        <SelectDropdown
          value={filters.compliance}
          onChange={(e) => updateFilter("compliance", e.target.value)}
          options={complianceOptions}
          title="Compliance"
        />

        <DateDropdown
  value={filters.datePublished}
  onChange={(value) => updateFilter("datePublished", value)}
  title="Date Published"
/>

        <SelectDropdown
          value={filters.status}
          onChange={(e) => updateFilter("status", e.target.value)}
          options={statusOptions}
          title="Status"
        />

        <Button className={styles.clearButton} onClick={clearFilters}>
          ✕ Clear all
        </Button>
      </Stack>

    
    </Stack>
  </Stack>
);
};
export default QstnrFilter;