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
import { Pagination } from "../../../../common/ui/Pagination";
import SelectDropdown from "../../../../common/ui/SelectDropdown";
import { Button } from "@mui/material";

const DeviceIdentificationView = () => {
  const {
    activeTab,
    searchTerm,
    isModalOpen,
    // scopingDataArray,
    currentPage,
    handleTabClick,
    handlePageChange,
    totalPages,
    rowsPerPage,
    totalCount,
    dispatch,
    // selectedQuestionnaire,
    // setSelectedQuestionnaire,
    deviceOptions,
    // deviceRefName,
    selectedCategory,
    setSelectedCategory,
    // selectedReference,
    // setSelectedReference,
    // selectedAssessor,
    // setSelectedAssessor,
    // selectedDate,
    // setSelectedDate,
  } = useDeviceIdentification();

  return (
    <div className={styles.deviceContainer}>
      <div className={styles.rightControls}>
        <div>
          <SearchBar
            className={styles.searchBar}
            value={searchTerm}
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
            placeholder="Search Asset Category, Asset Ref..."
          />
        </div>
        <div className={styles.dropDownFilters}>
          {/* <SelectDropdown
            value={selectedQuestionnaire}
            onChange={(e) => {
              const selectedId = e.target.value;
              setSelectedQuestionnaire(selectedId);

            
            }}
            options={(scopingDataArray || [])
              .filter((q) => q?.title && q?.id)
              .map((q) => ({
                label: q.title,
                value: q.id,
              }))}
            title="Questionnaire Name"
          /> */}

          <SelectDropdown
            value={selectedCategory}
            onChange={(e) => {
              const selectedId = e.target.value;
              setSelectedCategory(selectedId);

              // If you want to dispatch:
              // dispatch(setRoleFilter(selectedId));
            }}
            options={deviceOptions}
            title="Asset Category"
          />

          <SelectDropdown
            value={selectedCategory}
            onChange={(e) => {
              const selectedId = e.target.value;
              setSelectedCategory(selectedId);

              // If you want to dispatch:
              // dispatch(setRoleFilter(selectedId));
            }}
            options={deviceOptions}
            title="Asset Ref."
          />

          <SelectDropdown
            value={selectedCategory}
            onChange={(e) => {
              const selectedId = e.target.value;
              setSelectedCategory(selectedId);

              // If you want to dispatch:
              // dispatch(setRoleFilter(selectedId));
            }}
            options={deviceOptions}
            title="AE Assessors"
          />

          {/* Clear Filters Button */}
          <Button
            variant="outlined"
            // onClick={() => {
            //   dispatch(resetFilters());
            //   setSelectedTimeline("");
            //   setLocalSearchValue("");
            // }}
            className={styles.clearButton}
          >
            X Clear All
          </Button>
        </div>
      </div>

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

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={rowsPerPage}
        totalItems={totalCount}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default DeviceIdentificationView;
