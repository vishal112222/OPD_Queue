import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { setViewMode } from "../../redux/userManagementSlice";
import { openAddNewUserModal, closeAddNewUserModal } from "../../redux/AddNewUserSlice";

export const useUserManagement = () => {
    const dispatch = useDispatch();
    const viewMode = useSelector((state: RootState) => state.userManagement.viewMode);
    const users = useSelector((state: RootState) => state.userManagement.users);

    const [open, setOpen] = useState(false);

    const handleNewUser = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleAddNewUserClick = () => {
        dispatch(openAddNewUserModal());
    };

    const handleAddNewUserClose = () => {
        dispatch(closeAddNewUserModal());
    };

    const handleViewChange = (
        event: React.MouseEvent<HTMLElement>,
        newViewMode: "list" | "grid" | null
    ) => {
        if (newViewMode) {
            dispatch(setViewMode(newViewMode));
        }
    };

    return {
        handleNewUser,
        handleClose,
        open,
        handleViewChange,
        viewMode,
        handleAddNewUserClick,
        handleAddNewUserClose,
        users,
    };
};

export default useUserManagement;
