import React from "react";
import EnhancedTable from "../../../common/ui/EnhancedTable";
import Pagination from "../../../common/ui/Pagination";
import { useDispatch } from "react-redux";
// import { setCurrentPage, setEditingUser, deleteUser } from "../../../redux/userManagementSlice";
// import { openEditUserModal } from "../../../redux/EditUserSlice";
import { useUserManagementTable } from "../hooks/useUserManagementTable";
import { Edit, Delete } from "@mui/icons-material";
import { IconButton, Switch, Tooltip } from "@mui/material";
import { setCurrentPage } from "../../../redux/userManagementSlice";


interface User {
  // id: number;
  name: string;
  email: string;
  role: string;
  countryCode: number;
  mobileNumber: number;
  // dateJoined: string;
  // lastLogin: string;
  status: string;
}

const UserManagementListView: React.FC = () => {
  const dispatch = useDispatch();
  const { currentPageData, totalPages, currentPage, rowsPerPage, users } = useUserManagementTable();

  // const handleEditUser = (user: User) => {
  //     console.log("This is user from the handleEditUser", user);
  //     dispatch(setEditingUser(user));  // Save user to state
  //     dispatch(openEditUserModal());   // Open modal
  // };

  // const handleDeleteUser = (userId: number) => {
  //     if (window.confirm("Are you sure you want to delete this user?")) {
  //         dispatch(deleteUser(userId));
  //     }
  // };

  const columns = [
      { key: "name", header: "Name" },
      { key: "email", header: "Email" },
      { key: "role", header: "Role" },
      { key: "countryCode", header: "Country Code" },
      { key: "mobileNumber", header: "Mobile Number" },
      // {
      //   // key: "status",
      //   // header: "Status",
      //   render: (_:number, row:User) => (
      //     <Tooltip title={row.status}>
      //       <Switch
      //     checked={row.status === "Active"}
      //     // disabled
      //     sx={{
      //       "& .MuiSwitch-switchBase.Mui-checked": {
      //         color: "green", // Thumb color when active
      //       },
      //       "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
      //         backgroundColor: "green", // Track color when active
      //       },
      //     }}
      //   />
      //     </Tooltip>
      //   ),
      // },
      {
          key: "actions",
          header: "Actions",
          render: (_:number, row:User) => {
            console.log("Row inside render function:", row);
            return (
                <>
                    <IconButton 
                    // onClick={() => { handleEditUser(row); console.log("Row when clicking Edit:", row); }}
                    >
                        <Edit />
                    </IconButton>
                    <IconButton 
                    // onClick={() => handleDeleteUser(row.id)}
                    >
                        <Delete color="error" />
                    </IconButton>
                </>
            );
        },
      },
  ];

  return (
      <div style={{ marginTop: "20px" }}>
          <EnhancedTable
              columns={columns}
              data={currentPageData}
              showCheckbox={true}
              idField="id"
          />
          <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={rowsPerPage}
              totalItems={users.length}
              onPageChange={(page) => dispatch(setCurrentPage(page))}
          />
            {/* Delete Modal Component */}
            {/* <DeleteUserModal open={isDeleteModalOpen} onClose={handleMenuClose} userId={selectedUser?.id} onDelete={handleDeleteUser} /> */}
      </div>
  );
};

export default UserManagementListView;
