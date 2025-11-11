import { useDispatch } from "react-redux";
import { setActiveTab, setModalOpen, setSearchTerm } from "../../../../redux/deviceIdentificationSlice";
import styles from "./DeviceIdentificationView.module.css";
import Device from "./components/Device";
import SearchBar from "../../../../common/ui/SearchBar";
import AddDeviceModal from "./components/AddDeviceModel";
import { useDeviceIdentification } from "./useDeviceIdentificationView";
import CDEDocuments from "../Scoping/components/CDEDocuments";
import { Pagination } from "../../../../common/ui/Pagination"

const DeviceIdentificationView = () => {
  const dispatch = useDispatch();
  const {
    activeTab,
    searchTerm,
    isModalOpen,
  } = useDeviceIdentification(); 
  
  const handleTabClick = (tabName: string) => {
    dispatch(setActiveTab(tabName));
  };
  const { currentPage, totalPages, rowsPerPage, totalCount, setCurrentPage } = useDeviceIdentification();
  const { fetchDevices } = useDeviceIdentification();

  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page));
    (fetchDevices());

  };
  return (
    <div className={styles.deviceContainer}>
      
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

     
      <div className={styles.tabContent}>
        {activeTab === "Device" && <Device />}
        {activeTab === "CDE Documents" && <CDEDocuments />}
      </div>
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