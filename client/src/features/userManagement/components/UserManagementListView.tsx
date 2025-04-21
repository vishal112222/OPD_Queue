import EnhancedTable from "../../../common/ui/EnhancedTable";
import Pagination from "../../../common/ui/Pagination";
import { useUserManagementTable } from "../hooks/useUserManagementTable";
import { Edit, Delete } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import { useEffect } from "react";
import DeleteUserModal from "./DeleteUserModal";
import styles from "../UserManagement.module.css";
import { User } from "../../../redux/userManagementSlice";

const UserManagementListView = () => {

  const { totalPages,
    currentPage,
    rowsPerPage,
    selectedUserId,
    paginatedData, 
    filteredUserData, 
    handleEditUser, 
    setCurrentPage, 
    fetchUsers, 
    dispatch, 
    axiosInstance,
    handleDeleteUser, 
    isDeleteModalOpen,
    handleCloseDeleteModal,
    
  } = useUserManagementTable();

  useEffect(() => {
    if (!isDeleteModalOpen) {
      dispatch(fetchUsers(axiosInstance));
    }
  }, [isDeleteModalOpen]);
  const columns = [
    { key: "name", header: "User Name" },
    { key: "roles", header: "Role" },
    { key: "mobileNumber", header: "Contact Number" },
    { key: "email", header: "email" },
    {
      key: "status",
      header: "Status",
      render: (_: number, row: User) => (
        <div
          className={
            row.status === "Active"
              ? styles.activeStatus
              : styles.inactiveStatus
          }
        >
          {row.status === "Active" ? "Active" : "Inactive"}
        </div>
      ),
    },

    {
      key: "actions",
      header: "Actions",
      render: (_: number, row: User) => {
        return (
          <>
            <IconButton
              onClick={() => {
                handleEditUser(row);
                console.log("Row when clicking Edit:", row);
              }}
            >
              <Edit fontSize="small" />
            </IconButton>
            {/* if the role is SuperAdmin, do not show the delete button */}
            {!row.roles.includes("SuperAdmin") && (
            <IconButton 
              onClick={() => { handleDeleteUser(row.id,row); }}
            >
            <Delete fontSize="small" />
            </IconButton>
            )}

          </>
        );
      },
    },
  ];

  return (
    <div style={{ marginTop: "20px" }}>
      <EnhancedTable
        columns={columns}
        data={paginatedData}
        showCheckbox={false}
        idField="id"
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={rowsPerPage}
        totalItems={filteredUserData.length}
        onPageChange={(page) => dispatch(setCurrentPage(page))}
      />
      
<DeleteUserModal
  open={isDeleteModalOpen}
  onClose={handleCloseDeleteModal}
  userId={selectedUserId?.toString() ?? ''}
  onDelete={handleCloseDeleteModal}
/>
    </div>
  );
};

export default UserManagementListView;
