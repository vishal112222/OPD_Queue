import {
  setModalOpen,
  setSearchTerm,
} from "../../../../redux/deviceIdentificationSlice";
import styles from "./DeviceIdentificationView.module.css";
import Device from "./components/Device";
import SearchBar from "../../../../common/ui/SearchBar";
import AddDeviceModal from "./components/AddDeviceModel";
import { useDeviceIdentification } from "./useDeviceIdentificationView";
import CDEDocuments from "../Scoping/components/CDEDocuments";
import SelectDropdown from "../../../../common/ui/SelectDropdown";
import { Button, Stack, Tooltip } from "@mui/material";

const DeviceIdentificationView = () => {
  const {
    activeTab,
    searchTerm,
    isModalOpen,
    handleTabClick,
    dispatch,
    selectedQuestionnaire,
    setSelectedQuestionnaire,
    deviceOptions,
    scopingDataArray,
    selectedCategory,
    setSelectedCategory,
    selectedReference,
    setSelectedReference,
    selectedAssessor,
    setSelectedAssessor,
    selectedDate,
    setSelectedDate,
    assessmentOptions,
    referenceOptions,
    dateOptions,
    resetFilters,
  } = useDeviceIdentification();

  return (
    <div className={styles.deviceContainer}>
      <Stack direction="row" spacing={2} className={styles.rowCenter}>
        <div className={styles.searchContainer}>
          <SearchBar
            className={styles.searchBar}
            value={searchTerm}
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
            placeholder="Search Asset Category, Asset Ref..."
          />
        </div>
        <div className={styles.dropDownFilters}>
          <SelectDropdown
            value={selectedQuestionnaire}
            onChange={(e) => {
              setSelectedQuestionnaire(e.target.value);
            }}
            options={(scopingDataArray || [])
              .filter((q): q is { title: string; id: string } =>
                Boolean(q?.title && q?.id)
              )
              .map((q) => ({
                label: q.title,
                value: q.title,
              }))}
            title="Questionnaire Name"
          />

          <SelectDropdown
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
            }}
            options={deviceOptions}
            title="Asset Category"
          />

          <SelectDropdown
            value={selectedReference}
            onChange={(e) => {
              const selectedId = e.target.value;
              setSelectedReference(selectedId);
            }}
            options={referenceOptions}
            title="Asset Ref."
          />

          <SelectDropdown
            value={selectedAssessor}
            onChange={(e) => {
              const selectedId = e.target.value;
              setSelectedAssessor(selectedId);
            }}
            options={assessmentOptions}
            title="AE Assessors"
          />

          <SelectDropdown
            value={selectedDate}
            onChange={(e) => {
              const selectedId = e.target.value;
              setSelectedDate(selectedId);
            }}
            options={dateOptions}
            title="Date Published"
          />


          <Tooltip title="Clear all filters" arrow>
            <Button
              variant="outlined"
              onClick={resetFilters}
              className={styles.clearButton}
            >
              X
            </Button>
          </Tooltip>
        </div>
      </Stack>

      <div className={styles.headerContainer}>
        <div className={styles.ScopingtabContainer}>
          {["Assets", "CDE Documents"].map((tab) => (
            <button
              key={tab}
              className={`${styles.tab} ${
                activeTab === tab ? styles.activeTab : ""
              }`}
              onClick={() => handleTabClick(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.tabContent}>
        {activeTab === "Assets" && <Device />}
        {activeTab === "CDE Documents" && <CDEDocuments />}
      </div>

      <AddDeviceModal
        isOpen={isModalOpen}
        onClose={() => dispatch(setModalOpen(false))}
      />

    </div>
  );
};

export default DeviceIdentificationView;
