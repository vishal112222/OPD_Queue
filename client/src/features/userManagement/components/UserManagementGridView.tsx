import {
  Grid,
  Card,
  Typography,
  IconButton,
  CardActions,
  Box,
  Menu,
  MenuItem,
  CircularProgress,
  Divider,
} from "@mui/material";
import { MoreVert as Edit, Delete, MoreHoriz } from "@mui/icons-material";
import { useEffect } from "react";
import {

  fetchUsers,
} from "../../../redux/userManagementSlice";
import DeleteUserModal from "./DeleteUserModal";

import { useUserManagementTable } from "../hooks/useUserManagementTable";
import styles from "./UserManagementGridView.module.css";

const UserManagementGridView = () => {
  const { dispatch,
    loading,
    error,
    axiosInstance,
    handleMenuClose,
    handleMenuOpen,
    anchorEl,
    selectedUserId,
    selectedUser,
    paginatedData,
    handleEditUser,
    handleDeleteUser,
    isDeleteModalOpen,
    handleCloseDeleteModal,
  } = useUserManagementTable()

  useEffect(() => {
    dispatch(fetchUsers(axiosInstance));
  }, [dispatch, axiosInstance]);

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="200px"
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="200px"
      >
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={2} className={styles.gridContainer}>
      {paginatedData.map((user) => (
        <Grid item xs={12} sm={6} md={3} key={user.id}>
          <Card className={styles.gridCard}>
            <div className={styles.headerContainer}>
              <div className={styles.contentContainer}>
                <Typography variant="h4">{user.name}</Typography>
                <Typography variant="body2" className={styles.roleContainer}>
                  {user.roles.join(", ")}
                </Typography>
              </div>

              <Divider />
              <div className={styles.dataContainer}>
                <Box className={styles.leftgridData}>
                  <Typography variant="body2">Contact</Typography>
                  <Typography variant="body2">Email</Typography>
                </Box>
                <Box className={styles.gridData}>
                  <Typography variant="body2">
                    +{user.countryCode} - {user.mobileNumber}
                  </Typography>
                  <Typography variant="body2">{user.email}</Typography>
                </Box>
              </div>
            </div>
            <Divider />
            <CardActions className={styles.cardActions}>
              <div
                className={
                  user.status === "Active"
                    ? styles.activeStatusGrid
                    : styles.inactiveStatusGrid
                }
              >
                {user.status === "Active" ? "Active" : "Inactive"}
              </div>
              <IconButton onClick={(event) => handleMenuOpen(event, user)}>
                <MoreHoriz />
              </IconButton>
            </CardActions>
          </Card>
        </Grid>
      ))}

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => selectedUser && handleEditUser(selectedUser)}>
          <Edit fontSize="small" sx={{ mr: 1 }} /> Edit
        </MenuItem>
        <MenuItem
          onClick={() => selectedUser && handleDeleteUser(selectedUser.id || '')}
        >
          <Delete fontSize="small" sx={{ mr: 1 }} /> Delete
        </MenuItem>
      </Menu>

      <DeleteUserModal
  open={isDeleteModalOpen}
  onClose={handleCloseDeleteModal}
  userId={selectedUserId?.toString() ?? ''}
  onDelete={handleCloseDeleteModal}
/>
    </Grid>
  );
};

export default UserManagementGridView;
