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
} from "@mui/material";
import { MoreVert as MoreVertIcon, Edit, Delete } from "@mui/icons-material";
import { RootState } from "../../../redux/store";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { setEditingUser, deleteUser } from "../../../redux/userManagementSlice";
import { openEditUserModal } from "../../../redux/EditUserSlice";
import DeleteUserModal from "./DeleteUserModal";
import useAxios from "../../../api/useAxios";
import { closeDeleteModal, openDeleteModal } from "../../../redux/DeleteUserModalSlice";


const UserManagementGridView = () => {
    const dispatch = useDispatch();
    const axiosInstance = useAxios();
    const rows = useSelector((state: RootState) => state.userManagement.users);
    const { search, roles, status } = useSelector((state: RootState) => state.userManagement);
    const isDeleteModalOpen = useSelector((state: RootState) => state.modal.isDeleteModalOpen);

    const [ userData,setUserData] = useState([]);
    console.log("User Data:", userData);
      // Fetch users data from API
      useEffect(() => {
        const fetchUsers = async () => {
          try {
            const response = await axiosInstance.get("api/users/search", {
              withCredentials: true,
            });
            console.log("API response:", response.data);
            setUserData(response.data); // Store the fetched data in state
          } catch (error) {
            console.error("Error fetching users:", error);
          }
        };
    
        fetchUsers();
      }, [axiosInstance]);
    
    const filteredRows = rows.filter((row) => {
        return (
            row.name.toLowerCase().includes(search.toLowerCase()) &&
            (roles ? row.roles === roles : true) &&
            (status ? row.status === status : true)
        );
    });

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedUser, setSelectedUser] = useState<any | null>(null);

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, user: any) => {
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

    const handleDeleteUser = () => {
        if (selectedUser) {
            dispatch(openDeleteModal());
            dispatch(deleteUser(selectedUser.id));
        }
        
        handleMenuClose();
    };

    return (
        <Grid container spacing={2} sx={{ mt: 2 }}>
            {filteredRows.map((row) => (
                <Grid item xs={12} sm={6} md={3} key={row.id}>
                    <Card sx={{ borderRadius: "8px", boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)", backgroundColor: "#fff", height: "100%" }}>
                        <CardContent>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 3, mb: 2 }}>
                                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1, fontSize: "1rem" }}>
                                    {row.name}
                                </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ display: "inline", backgroundColor: "#e0f7ff", color: "#007bff", borderRadius: "16px", padding: "2px 8px", fontSize: "0.75rem" }}>
                                {row.roles.join(", ")}
                            </Typography>
                            {/* <Typography variant="body2" sx={{ mt: 2 }}>
                                Published: {row.dateJoined}
                            </Typography>
                            <Typography variant="body2">
                                Last modified: {row.lastLogin}
                            </Typography> */}
                        </CardContent>
                        <CardActions sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Switch checked={row.status === "Active"} sx={{
                                "& .MuiSwitch-switchBase.Mui-checked": { color: "green" },
                                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { backgroundColor: "green" },
                            }} />
                            <IconButton onClick={(event) => handleMenuOpen(event, row)}>
                                <MoreVertIcon />
                            </IconButton>
                        </CardActions>
                    </Card>
                </Grid>
            ))}

            {/* Menu for Actions */}
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem onClick={handleEditUser}>
                    <Edit fontSize="small" sx={{ mr: 1 }} /> Edit
                </MenuItem>
                <MenuItem onClick={handleDeleteUser}>
                    <Delete fontSize="small" sx={{ mr: 1, color: "red" }} /> Delete
                </MenuItem>
            </Menu>

            {/* Delete Modal Component */}
            <DeleteUserModal open={isDeleteModalOpen} 
            onClose={handleMenuClose} 
            userId={selectedUser?.id} 
            onDelete={()=> {dispatch(deleteUser(selectedUser?.id));
            dispatch(closeDeleteModal());}} />
        </Grid>
    );
};

export default UserManagementGridView;
