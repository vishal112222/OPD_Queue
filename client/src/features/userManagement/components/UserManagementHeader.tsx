import styles from "../UserManagement.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import SearchBar from "../../../common/ui/SearchBar";
import useUserManagement from "../useUserManagement";
import { useSelector, useDispatch } from "react-redux";
import { setSearchFilter } from "../../../redux/userManagementSlice";
import { RootState } from "../../../redux/store";
import AddNewUser from "./AddNewUser";
import EditUser from "./EditUser";

const UserManagementHeader = () => {
  const dispatch = useDispatch();
  const search = useSelector((state: RootState) => state.userManagement.search);
  const { handleAddNewUserClick, handleAddNewUserClose } = useUserManagement();

  return (
    <div>
      <div className={styles.headerContainer}>
        <div className={styles.headerText}>User Management</div>

        <div className={styles.buttonContainer}>
          <PrimaryButton
            className={styles.primaryButton}
            onClick={handleAddNewUserClick}
          >
            + Add New User
          </PrimaryButton>

          {/* SearchBar */}
          <div className={styles.searchBar}>
            <SearchBar
              className={styles.searchBar}
              value={search}
              onChange={(e) => dispatch(setSearchFilter(e.target.value))}
            />
          </div>
        </div>
      </div>
      <AddNewUser />
    <EditUser /> {/* Add the modal */}
    </div>

    
  );
};

export default UserManagementHeader;
