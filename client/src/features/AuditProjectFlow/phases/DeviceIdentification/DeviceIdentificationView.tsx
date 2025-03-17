import { useDispatch } from "react-redux";
import { setActiveTab, setModalOpen, setSearchTerm } from "../../../../redux/deviceIdentificationSlice";
import styles from "./DeviceIdentificationView.module.css";
import CDEDocuments from "./components/CDEDocuments";
import Device from "./components/Device";
import SearchBar from "../../../../common/ui/SearchBar";
import AddDeviceModal from "./components/AddDeviceModel";
import { useDeviceIdentification } from "./useDeviceIdentificationView";

const DeviceIdentificationView = () => {
  const dispatch = useDispatch();
  const {
    activeTab,
    searchTerm,
    isModalOpen,
    setCurrentPage,
    currentPage,
  } = useDeviceIdentification(); 
  const totalPages = 10
  const handleTabClick = (tabName: string) => {
    dispatch(setActiveTab(tabName));
  };

  return (
    <div>
      {/* Tabs and Search Bar Container */}
      <div className={styles.headerContainer}>
        <div className={styles.ScopingtabContainer}>
          {["Device", "CDE Documents"].map((tab) => (
            <button
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ""}`}
              onClick={() => handleTabClick(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className={styles.rightControls}>
          <button
            className={styles.addDeviceButton}
            onClick={() => dispatch(setModalOpen(true))}
          >
            + Add Device
          </button>
          <AddDeviceModal isOpen={isModalOpen} onClose={() => dispatch(setModalOpen(false))} />
          <div className={styles.searchBarContainer}>
            <SearchBar
              className={styles.searchBar}
              value={searchTerm}
              
              onChange={(e) => dispatch(setSearchTerm(e.target.value))} 
            />
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className={styles.tabContent}>
        {activeTab === "Device" && <Device />}
        {activeTab === "CDE Documents" && <CDEDocuments />}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          >
            Previous
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default DeviceIdentificationView;