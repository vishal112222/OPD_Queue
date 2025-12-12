import styles from "../UserManagement.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import useUserManagement from "../useUserManagement";
import AddNewUser from "./AddNewUser";
import EditUser from "./EditUser";
import { Plus } from "lucide-react";

const UserManagementHeader = () => {
  const { handleAddNewUserClick } = useUserManagement();

  return (
    <>
      <div className={styles.headerContainer}>
        <div className={styles.headerText}>User Management</div>
        <div>
          <PrimaryButton
            children="Add New User"
            startIcon={<Plus size={16}/>}
            onClick={handleAddNewUserClick}
          />
        </div>
      </div>
      <AddNewUser />
      <EditUser />
    </>
  );
};

export default UserManagementHeader;
