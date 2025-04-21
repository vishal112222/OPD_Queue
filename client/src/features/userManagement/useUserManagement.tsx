import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../redux/store";
import { setViewMode } from "../../redux/userManagementSlice";
import {
  openAddNewUserModal,
  closeAddNewUserModal,
  addUser,
} from "../../redux/AddNewUserSlice";
import useAxios from "../../api/useAxios";
import { deleteUsers, updateUsers } from "../../api/user";
import { closeEditUserModal } from "../../redux/EditUserSlice";

import { validateEmail } from "./utils/validateEmail";
export const useUserManagement = () => {
  const dispatch: AppDispatch = useDispatch();
  const viewMode = useSelector(
    (state: RootState) => state.userManagement.viewMode
  );
  const users = useSelector((state: RootState) => state.userManagement.users);
  const axiosInstance = useAxios();
  const open = useSelector(
    (state: RootState) => state.usermodal.isAddUserModalOpen
  );
  const dropDownRoles = useSelector(
    (state: RootState) => state.usermodal.dropdownRoles
  );
  const editOpen = useSelector(
    (state: RootState) => state.editUser.isEditUserModalOpen
  );
  const editingUser = useSelector(
    (state: RootState) => state.userManagement.editingUser
  );

  const search = useSelector((state: RootState) => state.userManagement.search);
  const { status } = useSelector((state: RootState) => state.userManagement);
  const [editUserID, setEditUserID] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    roles: [""],
    status: "",
    countryCode: 1,
    mobileNumber: Number(0),
    __v: 0,
  });

  // const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roles, setRole] = useState<string[]>([]);
  const [mobileNumber, setMobileNumber] = useState("");
  const [roleError, setRoleError] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const handleCreateUser = async () => {
    setRoleError(false);
    setEmailError(false);
    if (!name || !email || !mobileNumber) {
      alert("Please fill in all required fields.");
      return;
    }
    if (!validateEmail(email)) {
      setEmailError(true);
      return;
    }
    if (roles.length === 0) {
      setRoleError(true);
      return;
    }

    const userData = {
      username: email,
      email,
      password: "Test@123",
      roles,
      name,
      countryCode: 91,
      status,
      mobileNumber: Number(mobileNumber),
      __v: 0,
    };

    try {
      dispatch(addUser({ userData, axiosInstance }));
      dispatch(closeAddNewUserModal());
      handleAddNewUserClose();
      setName("");
      setEmail("");
      setRole([]);
      setMobileNumber("");
    } catch (error) {
      alert(`Failed to create client: ${error}`);
    }
  };

  const handleAddNewUserClick = () => {
    dispatch(openAddNewUserModal());
  };

  const handleAddNewUserClose = () => {
    dispatch(closeAddNewUserModal());
  };

  const handleViewChange = (newViewMode: "list" | "grid" | null) => {
    if (newViewMode) {
      dispatch(setViewMode(newViewMode));
    }
  };

  const handleDeleteUser = async (
    userId: string,
    onDelete: (id: string) => void,
    onClose: () => void
  ) => {
    try {
      const res = await deleteUsers(axiosInstance, userId);
      if (res.success) {
        onDelete(userId);
        onClose();
      } else {
        alert("Failed to delete user: " + res.data.message);
      }
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const handleUpdateUser = () => {
    if (!validateEmail(formData.email)) {
      setEmailError(true);
      return;
    }
    console.log("Updating user:", formData);
    updateUsers(axiosInstance, formData, editUserID);
    dispatch(closeEditUserModal());
  };

  return {
    open,
    handleViewChange,
    viewMode,
    setViewMode,
    handleAddNewUserClick,
    handleAddNewUserClose,
    users,
    name,
    setName,
    email,
    setEmail,
    roles,
    setRole,
    mobileNumber,
    setMobileNumber,
    dropDownRoles,
    handleCreateUser,
    dispatch,
    editUserID,
    setEditUserID,
    formData,
    setFormData,
    search,
    status,
    editingUser,
    axiosInstance,
    editOpen,
    handleDeleteUser,
    handleUpdateUser,
    roleError,
    emailError,
    setEmailError,
    setRoleError,
  };
};

export default useUserManagement;
