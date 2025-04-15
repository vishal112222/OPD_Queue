import { AppDispatch, RootState } from "../../../redux/store";
import { selectFilteredUsers } from "../../../redux/userManagementSlice";
import { useState } from "react";
import { setCurrentPage, setEditingUser, fetchUsers } from "../../../redux/userManagementSlice";
// import { closeDeleteModal, openDeleteModal } from "../../../redux/DeleteUserModalSlice";

import { openEditUserModal } from "../../../redux/EditUserSlice";
import { useDispatch, useSelector } from "react-redux";
import useAxios from "../../../api/useAxios";
import { User } from "../../../redux/userManagementSlice";



export const useUserManagementTable = () => {
    const dispatch = useDispatch<AppDispatch>();
    const axiosInstance = useAxios();
    // const isDeleteModalOpen = useSelector((state: RootState) => state.userDeleteModal.isDeleteModalOpen);
    const filteredUsers = useSelector(selectFilteredUsers);
    const currentPage = useSelector((state: RootState) => state.userManagement.currentPage);
    const rowsPerPage = useSelector((state: RootState) => state.userManagement.rowsPerPage);
    const { search, status, users } = useSelector((state: RootState) => state.userManagement);
    const loading = useSelector(
        (state: RootState) => state.userManagement.loading
    );
    const error = useSelector((state: RootState) => state.userManagement.error);

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    // const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const [selectedUserId, setSelectedUserId] = useState<string | null>(null);


    const totalPages = Math.ceil(filteredUsers.length / rowsPerPage);

    const currentPageData = filteredUsers.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );

    const filteredUserData = users.filter((user) => {
        const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = status ? user.status === status : true;
        return matchesSearch && matchesStatus;
    });

    const paginatedData = filteredUserData.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );

    const handleEditUser = (user: User) => {
        dispatch(setEditingUser(user));
        dispatch(openEditUserModal());
    };

    const handleCloseDeleteModal = () => {
        setIsDeleteModalOpen(false); 
        setSelectedUserId(null);
      };

    const handleDeleteUser = (userId: string) => {
        setSelectedUserId(userId);
        setIsDeleteModalOpen(true);    
    };


    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, user: User) => {
        setAnchorEl(event.currentTarget);
        setSelectedUser(user);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedUser(null);
    };


    return {
        users: filteredUsers,
        currentPageData, 
        totalPages,
        currentPage, 
        rowsPerPage,
        selectedUserId,
        setSelectedUserId,
        paginatedData, 
        filteredUserData,
        handleEditUser,
        setCurrentPage, 
        fetchUsers,
        dispatch, 
        handleDeleteUser, 
        axiosInstance,
        // closeDeleteModal, 
        handleMenuOpen,
        handleMenuClose, 
        anchorEl,
        setAnchorEl,
        selectedUser,
        setSelectedUser,
        loading,
        error,
        isDeleteModalOpen,
        handleCloseDeleteModal,
       
    };
};
