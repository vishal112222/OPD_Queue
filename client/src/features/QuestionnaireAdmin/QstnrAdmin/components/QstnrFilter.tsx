import { useEffect } from "react";
import { Stack, Button } from "@mui/material";
import SelectDropdown from "../../../../common/ui/SelectDropdown";
import { useQstnrAdmin } from "../useQstnrAdmin";
import { getLookup } from "../../../../api/lookup";
import ToggleViewSwitch from "../../../../common/ui/ToggleSwitch";
import { resetFilters, setViewMode } from "../../../../redux/qstnrFilterSlice";
import { useSelector } from "react-redux";
import SearchBar from "../../../../common/ui/SearchBar";
import styles from "../QstnrAdmin.module.css";
import DateDropdown from "../../../../common/ui/DateDropdown";
import { RootState } from "../../../../redux/store";

const QstnrFilter = () => {
  const {
    qstnrFilters,
    updateFilter,
    questionnaireTypeOptions,
    setQuestionnaireTypeOptions,
    industryOptions,
    setIndustryOptions,
    industrySizeOptions,
    setIndustrySizeOptions,
    complianceOptions,
    setComplianceOptions,
    statusOptions,
    localSearchValue,
    setLocalSearchValue,
    setStatusOptions,
    handleSearchChange,
    dispatch,
    axiosInstance,
  } = useQstnrAdmin();

  const viewMode = useSelector(
    (state: RootState) => state.qstnrFilters.viewMode
  );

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
      <SearchBar
        value={localSearchValue}
        onChange={handleSearchChange}
        className={styles.searchBar}
        placeholder="Seacrh Questionnaire Name"
      />

      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        className={styles.filtersRow}
      >
        <Stack direction="row" className={styles.filterOptions}>
          <SelectDropdown
            value={qstnrFilters.Phase}
            onChange={(e) => updateFilter("Phase", e.target.value)}
            options={questionnaireTypeOptions}
            title="Questionnaire Type"
          />

          <SelectDropdown
            value={qstnrFilters.industry}
            onChange={(e) => updateFilter("industry", e.target.value)}
            options={industryOptions}
            title="Industry"
          />

          <SelectDropdown
            value={qstnrFilters.industrySize}
            onChange={(e) => updateFilter("industrySize", e.target.value)}
            options={industrySizeOptions}
            title="Industry Size"
          />

          <SelectDropdown
            value={qstnrFilters.compliance}
            onChange={(e) => updateFilter("compliance", e.target.value)}
            options={complianceOptions}
            title="Compliance Type"
          />

          <DateDropdown
            value={qstnrFilters.datePublished}
            onChange={(value) => updateFilter("datePublished", value)}
            title="Date Published"
          />

          <SelectDropdown
            value={qstnrFilters.status}
            onChange={(e) => updateFilter("status", e.target.value)}
            options={statusOptions}
            title="Status"
          />

          <Button
            variant="outlined"
            onClick={() => {
              dispatch(resetFilters());
              setLocalSearchValue("");
            }}
            className={styles.clearButton}
          >
            <span className={styles.clearbuttonText}>X Clear All</span>
          </Button>

          <div className={styles.toggleViewContainer}>
            <ToggleViewSwitch
              value={viewMode}
              onChange={(newView) => dispatch(setViewMode(newView))}
            />
          </div>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default QstnrFilter;
