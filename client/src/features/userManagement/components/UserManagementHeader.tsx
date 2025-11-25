import styles from "../UserManagement.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import useUserManagement from "../useUserManagement";
import AddNewUser from "./AddNewUser";
import EditUser from "./EditUser";
import { Plus } from "lucide-react";

const UserManagementHeader = () => {
  const { handleAddNewUserClick } = useUserManagement();

 
 

  return (
    <div>
      <div className={styles.headerContainer}>
        <div className={styles.headerText}>User Management</div>

        <div className={styles.buttonContainer}>
          <PrimaryButton
            className={styles.primaryButton}
            onClick={handleAddNewUserClick}
          >
            <div className={styles.plusAdd}><Plus className={styles.plus}/> Add New User</div>
          </PrimaryButton>

          {/* SearchBar */}
          {/* <div className={styles.searchBar}>
            <SearchBar
              className={styles.searchBar}
              value={localSearchValue}
              onChange={handleSearchChange}
            />
          </div> */}
        </div>
      </div>
      <AddNewUser />
      <EditUser /> {/* Add the modal */}
    </div>
  );
};

export default UserManagementHeader;


