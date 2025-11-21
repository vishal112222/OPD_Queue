import styles from "../styles/ClientManagement.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
// import SearchBar from "../../../common/ui/SearchBar";
import AddNewClient from "./AddNewClient";
import useClientManagement from "../useClientManagement";
import { Plus } from "lucide-react";

const ClientManagementHeader = () => {

  const { handleAddNewClientClick } = useClientManagement();

  return (
    <div className={styles.headerContainer}>
      <div className={styles.headerText}>Client Overview</div>

      {/* PrimaryButton */}
      <div className={styles.buttonContainer}>
        <PrimaryButton
          className={styles.primaryButton}
          onClick={handleAddNewClientClick}
        >
          <Plus className={styles.plusIcon}size={14} /> Add New Client
        </PrimaryButton>

        {/* SearchBar with Debouncing */}
         
        
      </div>

      {/* Modals */}
      <AddNewClient />
      {/* <EditClient /> */}
    </div>
  );
};

export default ClientManagementHeader;
