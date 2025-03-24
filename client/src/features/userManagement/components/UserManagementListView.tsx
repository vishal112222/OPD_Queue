import EnhancedTable from "../../../common/ui/EnhancedTable";
import Pagination from "../../../common/ui/Pagination";
import { useDispatch, useSelector } from "react-redux";
// import { setCurrentPage, setEditingUser, deleteUser } from "../../../redux/userManagementSlice";
// import { openEditUserModal } from "../../../redux/EditUserSlice";
import { useUserManagementTable } from "../hooks/useUserManagementTable";
import { Edit, Delete } from "@mui/icons-material";
import { IconButton, Switch, Tooltip } from "@mui/material";
import { deleteUser, setCurrentPage, setEditingUser } from "../../../redux/userManagementSlice";
import useAxios from "../../../api/useAxios";
import { useEffect, useState } from "react";
import { openEditUserModal } from "../../../redux/EditUserSlice";
import DeleteUserModal from "./DeleteUserModal";
import { RootState } from "../../../redux/store";
import { closeDeleteModal } from "../../../redux/DeleteUserModalSlice";


interface User {
  id: number;
  username: string;
  name: string;
  email: string;
  roles: string[];
  countryCode: 1;
  mobileNumber: 7804545454;
  __v: number;
  // dateJoined: string;
  // lastLogin: string;
  status: string;
}

const UserManagementListView = () => {
  const dispatch = useDispatch();
  const axiosInstance = useAxios();
  const { totalPages, currentPage, rowsPerPage } = useUserManagementTable();
  const isDeleteModalOpen = useSelector((state: RootState) => state.clientDeleteModal.isDeleteModalOpen);
  const [selectedUserId] = useState<number | null>(null);
  const [userData, setUserData] = useState<User[]>([]);
  
  // Fetch users data from API
  const fetchUsers = async () => {
    try {
      const response = await axiosInstance.get("api/users/search", {
        withCredentials: true,
      });
      console.log("Fetched Users:", response.data);
      setUserData(response.data.users); // Store the fetched data in state
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [axiosInstance]);

const handleEditUser = (user: User) => {
    console.log("Editing User: ", user);
    dispatch(setEditingUser(user));
    dispatch(openEditUserModal());
  };

  // const handleUpdateUser = async (user: User) => {
  //   console.log("Updating user:", user);

  //  const payload = {
  //    name: user.name,
  //    __v: user.__v,
  //  }
  //  console.log("This is payload", payload);
  //   try {
  //     const response = await axiosInstance.patch(`/api/users/updateuser/${user.id}`, payload, {
  //       withCredentials: true,
  //     })
  //     console.log("Update User API response:", response);
  //     if (response.status === 200) {
  //       const updatedUser = response.data;  

  //       dispatch(setEditingUser(updatedUser)); 

  //       setUserData((prevUserData) =>
  //           prevUserData.map((existingUser) =>
  //               existingUser.id === updatedUser.id ? { ...existingUser, ...updatedUser } : existingUser
  //           )
  //       );
  //       fetchUsers();
  //     }
  //   } catch (error) {
  //     console.error("Error Updating User", error);
  //   }
  // };

  const handleDeleteUser = async (userId: number) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        const response = await axiosInstance.delete(`/api/users/deleteuser/${userId}`, {
          withCredentials: true,
        });
        console.log("Delete User API response:", response.data);

        if (response.status === 200) {
          dispatch(deleteUser(userId));
          fetchUsers();
        }
      }
      catch (error) {
        console.error("Error deleting user:", error);
      }
      // dispatch(deleteUser(userId));

    };
  }


  const columns = [
    { key: "name", header: "Name" },
    { key: "email", header: "Email" },
    { key: "roles", header: "Role" },
    { key: "countryCode", header: "Country Code" },
    { key: "mobileNumber", header: "Mobile Number" },
    {
      key: "status",
      header: "Status",
      render: (_: number, row: User) => (
        <Tooltip title={row.status}>
          <Switch
            checked={row.status === "Active"}
            // disabled
            sx={{
              "& .MuiSwitch-switchBase.Mui-checked": {
                color: "green", // Thumb color when active
              },
              "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                backgroundColor: "green", // Track color when active
              },
            }}
          />
        </Tooltip>
      ),
    },

    {
      key: "actions",
      header: "Actions",
      render: (_: number, row: User) => {
        // console.log("Row inside render function:", row);
        return (
          <>
            <IconButton
              onClick={() => {
                handleEditUser(row);
                // console.log("Row when clicking Edit:", row);
              }}
            >
              <Edit />
            </IconButton>
            <IconButton
              onClick={() => { handleDeleteUser(row.id); console.log("Row when clicking Delete:", row); }}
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
        data={userData}
        showCheckbox={true}
        idField="id"
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={rowsPerPage}
        totalItems={userData.length}
        onPageChange={(page) => dispatch(setCurrentPage(page))}
      />
      {/* Delete Modal Component */}
      <DeleteUserModal open={isDeleteModalOpen}
        onClose={() => dispatch(closeDeleteModal())}
        userId={selectedUserId}
        onDelete={() => {
          if (selectedUserId !== null) {
            dispatch(deleteUser(selectedUserId));
          }
          dispatch(closeDeleteModal())
        }} />
    </div>
  );
};

export default UserManagementListView;
