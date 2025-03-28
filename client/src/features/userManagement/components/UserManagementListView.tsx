import EnhancedTable from "../../../common/ui/EnhancedTable";
import Pagination from "../../../common/ui/Pagination";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentPage, setEditingUser, deleteUser, fetchUsers } from "../../../redux/userManagementSlice";
import { openEditUserModal } from "../../../redux/EditUserSlice";
import { useUserManagementTable } from "../hooks/useUserManagementTable";
import { Edit, Delete } from "@mui/icons-material";
import { IconButton, Switch, Tooltip } from "@mui/material";
import useAxios from "../../../api/useAxios";
import { useEffect, useState } from "react";
import { AppDispatch, RootState } from "../../../redux/store";
import { closeDeleteModal, openDeleteModal } from "../../../redux/DeleteUserModalSlice";
import DeleteUserModal from "./DeleteUserModal";


interface User {
  id: number;
  username: string;
  name: string;
  email: string;
  roles: string[];
  countryCode: 1;
  mobileNumber: 7804545454;
  __v: number;
  status: string;
}

const UserManagementListView = () => {
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const isDeleteModalOpen = useSelector((state: RootState) => state.userDeleteModal.isDeleteModalOpen);
  const { search, status, users } = useSelector((state: RootState) => state.userManagement);
  const { totalPages, currentPage, rowsPerPage } = useUserManagementTable();
  // const [selectedUserId] = useState<number | null>(null);
  // const userData = useSelector((state: RootState) => state.userManagement.users);

  useEffect(() => {
    dispatch(fetchUsers(axiosInstance));
  }, [dispatch, axiosInstance]);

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

  const filteredUserData = users.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status ? user.status === status : true;
    return matchesSearch && matchesStatus;
  });

  // Pagination logic
  const paginatedData = filteredUserData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleDeleteUser = (userId: number) => {
    setSelectedUserId(userId);
    dispatch(openDeleteModal(true));
  };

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
      {/* Delete Modal Component */}
      <DeleteUserModal
        open={isDeleteModalOpen}
        onClose={() => dispatch(closeDeleteModal())}
        userId={selectedUserId ?? 0}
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
