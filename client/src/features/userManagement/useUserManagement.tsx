import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../redux/store";
import { setViewMode } from "../../redux/userManagementSlice";
import { openAddNewUserModal, closeAddNewUserModal, addUser } from "../../redux/AddNewUserSlice";
import useAxios from "../../api/useAxios";

export const useUserManagement = () => {
    const dispatch: AppDispatch = useDispatch();
    const viewMode = useSelector((state: RootState) => state.userManagement.viewMode);
    const users = useSelector((state: RootState) => state.userManagement.users);
    const axiosInstance = useAxios();
      const open = useSelector(
        (state: RootState) => state.usermodal.isAddUserModalOpen
      );
    // const [open, setOpen] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [roles, setRole] = useState<string[]>([]);
    const [mobileNumber, setMobileNumber] = useState("");
    const [dropDownRoles, setDropdownRoles] = useState<string[]>([]);

      const handleCreateUser = async () => {
        if (!name || !email || roles.length === 0) {
          alert("Please fill in all required fields.");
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
        setDropdownRoles,
        handleCreateUser
    };
};

export default useUserManagement;
