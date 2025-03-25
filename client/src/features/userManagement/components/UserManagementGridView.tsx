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
} from "@mui/material";
import { MoreVert as MoreVertIcon, Edit, Delete } from "@mui/icons-material";
import { RootState, AppDispatch } from "../../../redux/store";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { setEditingUser, deleteUser, fetchUsers } from "../../../redux/userManagementSlice";
import { openEditUserModal } from "../../../redux/EditUserSlice";
import DeleteUserModal from "./DeleteUserModal";
import { closeDeleteModal, openDeleteModal } from "../../../redux/DeleteUserModalSlice";
import { useUserManagementTable } from "../hooks/useUserManagementTable";
import useAxios from "../../../api/useAxios";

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
        <Grid container spacing={2} sx={{ mt: 2 }}>
            {paginatedData.map((user) => (
                <Grid item xs={12} sm={6} md={3} key={user.id}>
                    <Card sx={{ borderRadius: "8px", boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)", backgroundColor: "#fff", height: "100%" }}>
                        <CardContent>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 3, mb: 2 }}>
                                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1, fontSize: "1rem" }}>
                                    {user.name}
                                </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ display: "inline", backgroundColor: "#e0f7ff", color: "#007bff", borderRadius: "16px", padding: "2px 8px", fontSize: "0.75rem" }}>
                                {user.roles.join(", ")}
                            </Typography>
                            <Typography variant="body2" sx={{ mt: 2 }}>
                                {user.email}
                            </Typography>
                            <Typography variant="body2" sx={{ mt: 1 }}>
                                Phone: +{user.countryCode} {user.mobileNumber}
                            </Typography>
                        </CardContent>
                        <CardActions sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Switch checked={user.status === "Active"} sx={{
                                "& .MuiSwitch-switchBase.Mui-checked": { color: "green" },
                                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { backgroundColor: "green" },
                            }} />
                            <IconButton onClick={(event) => handleMenuOpen(event, user)}>
                                <MoreVertIcon />
                            </IconButton>
                        </CardActions>
                    </Card>
                </Grid>
            ))}

            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem onClick={handleEditUser}>
                    <Edit fontSize="small" sx={{ mr: 1 }} /> Edit
                </MenuItem>
                <MenuItem onClick={() => selectedUser && handleDeleteUser(selectedUser.id)}>
                    <Delete fontSize="small" sx={{ mr: 1, color: "red" }} /> Delete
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
        </Grid>
    );
};

export default UserManagementGridView;
