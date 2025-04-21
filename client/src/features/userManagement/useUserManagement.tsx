import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../redux/store";
import { setViewMode } from "../../redux/userManagementSlice";
import { openAddNewUserModal, closeAddNewUserModal, addUser } from "../../redux/AddNewUserSlice";
import useAxios from "../../api/useAxios";
import { validateEmail } from "./utils/validateEmail";
export const useUserManagement = () => {
    const dispatch: AppDispatch = useDispatch();
    const viewMode = useSelector((state: RootState) => state.userManagement.viewMode);
    const users = useSelector((state: RootState) => state.userManagement.users);
    const axiosInstance = useAxios();
      const open = useSelector(
        (state: RootState) => state.usermodal.isAddUserModalOpen
      );
      const dropDownRoles = useSelector((state: RootState) => state.usermodal.dropdownRoles);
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

    const handleViewChange = (
        newViewMode: "list" | "grid" | null
    ) => {
        if (newViewMode) {
            dispatch(setViewMode(newViewMode));
        }
    };

    return {
       
        open,
        handleViewChange,
        viewMode,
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
        roleError,
        setRoleError,
        emailError,
        setEmailError,
    };
};

export default useUserManagement;
