import {
    Grid,
    Card,
    CardContent,
    Typography,
    IconButton,
    Switch,
    CardActions,
    Box,
    Menu,
    MenuItem,
    CircularProgress,
    Divider,
} from "@mui/material";
import { MoreVert as MoreVertIcon, Edit, Delete, MoreHoriz } from "@mui/icons-material";
import { RootState, AppDispatch } from "../../../redux/store";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { setEditingUser, deleteUser, fetchUsers } from "../../../redux/userManagementSlice";
import { openEditUserModal } from "../../../redux/EditUserSlice";
import DeleteUserModal from "./DeleteUserModal";
import { closeDeleteModal, openDeleteModal } from "../../../redux/DeleteUserModalSlice";
import { useUserManagementTable } from "../hooks/useUserManagementTable";
import useAxios from "../../../api/useAxios";
import styles from "./UserManagementGridView.module.css";

interface User {
    id: number;
    name: string;
    email: string;
    roles: string[];
    countryCode: number;
    mobileNumber: number;
    status: string;
    __v: number;
}

const UserManagementGridView = () => {
    const dispatch = useDispatch<AppDispatch>();
    const axiosInstance = useAxios();
    const { currentPage, rowsPerPage, users } = useUserManagementTable();
    const isDeleteModalOpen = useSelector((state: RootState) => state.userDeleteModal.isDeleteModalOpen);
    const loading = useSelector((state: RootState) => state.userManagement.loading);
    const error = useSelector((state: RootState) => state.userManagement.error);
    const { search, status } = useSelector((state: RootState) => state.userManagement);

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

    useEffect(() => {
        dispatch(fetchUsers(axiosInstance));
    }, [dispatch, axiosInstance]);

    const filteredUsers = users.filter((user) => {
        const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = status ? user.status === status : true;
        return matchesSearch && matchesStatus;
    });

    const paginatedData = filteredUsers.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, user: User) => {
        setAnchorEl(event.currentTarget);
        setSelectedUser(user);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedUser(null);
    };

    const handleEditUser = () => {
        if (selectedUser) {
            dispatch(setEditingUser(selectedUser));
            dispatch(openEditUserModal());
        }
        handleMenuClose();
    };

    const handleDeleteUser = (userId: number) => {
        setSelectedUserId(userId);
        dispatch(openDeleteModal(true));
        handleMenuClose();
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
                <Typography color="error">{error}</Typography>
            </Box>
        );
    }

    return (
        <Grid container spacing={2} className={styles.gridContainer}>
            {paginatedData.map((user) => (
                <Grid item xs={12} sm={6} md={3} key={user.id}>
                    <Card className={styles.gridCard} >
                        <div className={styles.headerContainer}>
                            <div className={styles.contentContainer}>
                                <Typography variant="h4" >
                                    {user.name}
                                </Typography>
                                <Typography variant="body2" className={styles.roleContainer} >
                                    {user.roles.join(", ")}
                                </Typography>

                            </div>

                            <Divider />
                            <div className={styles.dataContainer}>
                                <Box className={styles.leftgridData}>
                                    <Typography variant="body2">
                                        Contact
                                    </Typography>
                                    <Typography variant="body2">
                                        Email
                                    </Typography>
                                </Box>
                                <Box className={styles.gridData}>
                                    <Typography variant="body2">
                                        +{user.countryCode} - {user.mobileNumber}
                                    </Typography>
                                    <Typography variant="body2">
                                        {user.email}
                                    </Typography>
                                </Box>
                            </div>
                        </div>
                        <Divider />
                        <CardActions className={styles.cardActions} >
                            <div className={user.status === "Active" ? styles.activeStatusGrid : styles.inactiveStatusGrid}>
                                {user.status === "Active" ? "Active" : "Inactive"}
                            </div>
                            <IconButton onClick={(event) => handleMenuOpen(event, user)}>
                                <MoreHoriz />
                            </IconButton>
                        </CardActions>
                    </Card>
                </Grid>
            ))
            }

            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem onClick={handleEditUser}>
                    <Edit fontSize="small" sx={{ mr: 1 }} /> Edit
                </MenuItem>
                <MenuItem onClick={() => selectedUser && handleDeleteUser(selectedUser.id)}>
                    <Delete fontSize="small" sx={{ mr: 1 }} /> Delete
                </MenuItem>
            </Menu>

            <DeleteUserModal
                open={isDeleteModalOpen}
                onClose={() => dispatch(closeDeleteModal())}
                userId={selectedUserId ?? 0}
                onDelete={() => {
                    if (selectedUserId) {
                        dispatch(deleteUser(selectedUserId));
                        dispatch(closeDeleteModal());
                    }
                }}
            />
        </Grid >
    );
};

export default UserManagementGridView;
