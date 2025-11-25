import styles from "../styles/ClientManagement.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import AddIcon from "@mui/icons-material/Add";
import AddNewClient from "./AddNewClient";
import useClientManagement from "../useClientManagement";

import { Typography } from "@mui/material";

const ClientManagementHeader = () => {

  const { handleAddNewClientClick } = useClientManagement();

  return (
    <div className={styles.headerContainer}>
      <div className={styles.headerText}>
      <Typography variant="h2">Client Overview</Typography>
      </div>
      {/* PrimaryButton */}
       <div className={styles.rightSection}>
     
        <PrimaryButton
        children= "Add New Client"
          className={styles.createClientButton}
          onClick={handleAddNewClientClick}
          startIcon= {<AddIcon />}
        />
        
      </div>

      {/* Modals */}
      <AddNewClient />
      {/* <EditClient /> */}
    </div>
  );
};

export default ClientManagementHeader;
