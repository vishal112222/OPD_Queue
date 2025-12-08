import styles from "../styles/ClientManagement.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import AddNewClient from "./AddNewClient";
import useClientManagement from "../useClientManagement";
import { Plus } from "lucide-react";

const ClientManagementHeader = () => {

  const { handleAddNewClientClick } = useClientManagement();

  return (
    <div className={styles.headerContainer}>
      <div className={styles.headerText}>Client Overview</div>


      {/* PrimaryButton */}
       <div>
     
        <PrimaryButton
          children= "Add New Client"
          onClick={handleAddNewClientClick}
           startIcon={<Plus size={16}/>}
        />
        
      </div>

      <AddNewClient />
      {/* <EditClient /> */}
    </div>
  );
};

export default ClientManagementHeader;
