import EnhancedTable from "../../../common/ui/EnhancedTable";
import Pagination from "../../../common/ui/Pagination";
import { useDispatch, useSelector } from "react-redux";
import {
  setCurrentPage,
  setEditingUser,
  fetchUsers,
  setSortOption,
  setSort,
} from "../../../redux/userManagementSlice";
import { openEditUserModal } from "../../../redux/EditUserSlice";
import { useUserManagementTable } from "../hooks/useUserManagementTable";
import { Box, IconButton } from "@mui/material";
import useAxios from "../../../api/useAxios";
import { useEffect, useState } from "react";
import { AppDispatch, RootState } from "../../../redux/store";
import {
  closeDeleteModal,
  openDeleteModal,
} from "../../../redux/DeleteUserModalSlice";
import DeleteUserModal from "./DeleteUserModal";
import styles from "../UserManagement.module.css";
import { User } from "../../../redux/userManagementSlice";
import PermissionDialog from "../../../common/ui/PermissionDialog";
import { usePermissions } from "../hooks/usePermissions";
import { closeSnackbar } from "../../../redux/userManagementSlice";
import FeedbackSnackbar from "../../../common/ui/FeedbackSnackbar";
import { ChevronsUpDown, Pen, Trash2 } from "lucide-react";
import { Menu, MenuItem } from "@mui/material";

const UserManagementListView = () => {
  const dispatch = useDispatch<AppDispatch>();
  const snackbar = useSelector(
    (state: RootState) => state.userManagement.snackbar
  );
  const axiosInstance = useAxios();
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const isDeleteModalOpen = useSelector(
    (state: RootState) => state.userDeleteModal.isDeleteModalOpen
  );
  const { search, status, usersOnboarded, roles, sort } = useSelector(
    (state: RootState) => state.userManagement
  );
  const { totalPages, currentPage, rowsPerPage, totalCount, users } =
    useUserManagementTable();
  const [permissionDialogOpen, setPermissionDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");

  const { canEditUser, canDeleteUser } = usePermissions();

  const currentUser = useSelector((state: RootState) => state.login.user);
  const handlePageChange = (newPage: number) => {
    const validPage = Math.max(1, Math.min(newPage, totalPages));
    if (validPage !== currentPage) {
      dispatch(setCurrentPage(validPage));
    }
  };
  useEffect(() => {
    const rolesString = Array.isArray(roles) ? roles.join(",") : roles;
    dispatch(
      fetchUsers({
        axiosInstance,
        page: currentPage,
        limit: 5,
        filters: { search, status, usersOnboarded, roles: rolesString },
        sort,
      })
    );
  }, [
    dispatch,
    axiosInstance,
    currentPage,
    roles,
    status,
    search,
    usersOnboarded,
    sort,
  ]);

  const handleEditUser = (user: User) => {
    if (!canEditUser(user)) {
      setDialogMessage("You are not allowed to edit this user.");
      setPermissionDialogOpen(true);
      return;
    }
    dispatch(setEditingUser(user));
    dispatch(openEditUserModal());
  };

  const handleDeleteUser = (userId: string, user: User) => {
    if (!canDeleteUser(user)) {
      setDialogMessage("You are not allowed to delete this user.");
      setPermissionDialogOpen(true);
      return;
    }
    setSelectedUserId(userId);
    dispatch(openDeleteModal(true));
  };

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const isSortMenuOpen = Boolean(anchorEl);

  const handleSortClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleSortSelect = (value: string) => {
    dispatch(setSortOption(value));

    const sortMapping: Record<string, any> = {
      oldest: { createDtTime: "asc" },
      newest: { createDtTime: "desc" },
      name_asc: { name: "asc" },
      name_desc: { name: "desc" },
    };

    dispatch(setSort(sortMapping[value] || {}));
    setAnchorEl(null);
  };

  const sortOption = useSelector(
    (state: RootState) => state.userManagement.sortOption
  );

  const columns = [
    {
      key: "name",
      header: (
        <div
          style={{ display: "flex", alignItems: "center", cursor: "pointer", justifyContent: "space-between" }}
          onClick={handleSortClick}
        >
          User Name
          <ChevronsUpDown size={16} style={{ marginLeft: 6 }} />
        </div>
      ),
    },
    { key: "roles", header: "Role" },
    { key: "mobileNumber", header: "Contact Number" },
    { key: "email", header: "Email" },
    {
      key: "status",
      header: "Status",
      render: (_: number, row: User) => (
        <div
          className={
            row.status === "Inactive"
              ? styles.inactiveStatus
              : styles.activeStatus
          }
        >
          {row.status === "Inactive" ? "Inactive" : "Active"}
        </div>
      ),
    },

    {
      key: "actions",
      header: "Actions",
      render: (_: number, row: User) => {
        // console.log("Row inside render function:", row);
        const isInactive = row.status === "Inactive";
        return (
          <>
            {/* if the role is SuperAdmin, do not show the delete button */}
            {!row.roles.includes("SuperAdmin") && (
              <IconButton
                onClick={() => {
                  if (!isInactive) handleDeleteUser(row.id, row);
                }}
                disabled={isInactive}
                style={{ color: isInactive ? "#D5D7DA" : "inherit" }}
              >
                <Trash2 fontSize="small" />
              </IconButton>
            )}

            <IconButton
              onClick={() => {
                if (!isInactive) handleEditUser(row);
                console.log("Row when clicking Edit:", row);
              }}
              disabled={isInactive}
              style={{ color: isInactive ? "#D5D7DA" : "inherit" }}
            >
              <Pen fontSize="small" />
            </IconButton>
          </>
        );
      },
    },
  ];

  return (
    <div className={styles.listViewContainer}>
      <EnhancedTable
        columns={columns}
        data={
          currentUser?.roles.includes("SuperAdmin")
            ? users
            : users.filter((user) => !user.roles.includes("SuperAdmin"))
        }
        showCheckbox={false}
        idField="id"
      />
      <Menu
        anchorEl={anchorEl}
        open={isSortMenuOpen}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{
    vertical: "bottom",
    horizontal: "right",
  }}
  transformOrigin={{
    vertical: "top",
    horizontal: "right",
  }}
      >
        {/* A → Z */}
        <MenuItem
          onClick={() => handleSortSelect("name_asc")}
          className={`${styles.menuItem} ${
            sortOption === "name_asc" ? styles.selected : styles.unselected
          }`}
        >
          <Box
            className={`${styles.circle} ${
              sortOption === "name_asc" ? styles.circleSelected : ""
            }`}
          />
          A → Z
        </MenuItem>

        {/* Z → A */}
        <MenuItem
          onClick={() => handleSortSelect("name_desc")}
          className={`${styles.menuItem} ${
            sortOption === "name_desc" ? styles.selected : styles.unselected
          }`}
        >
          <Box
            className={`${styles.circle} ${
              sortOption === "name_desc" ? styles.circleSelected : ""
            }`}
          />
          Z → A
        </MenuItem>

        {/* Oldest */}
        <MenuItem
          onClick={() => handleSortSelect("oldest")}
          className={`${styles.menuItem} ${
            sortOption === "oldest" ? styles.selected : styles.unselected
          }`}
        >
          <Box
            className={`${styles.circle} ${
              sortOption === "oldest" ? styles.circleSelected : ""
            }`}
          />
          ↑ Oldest First
        </MenuItem>

        {/* Newest */}
        <MenuItem
          onClick={() => handleSortSelect("newest")}
          className={`${styles.menuItem} ${
            sortOption === "newest" ? styles.selected : styles.unselected
          }`}
        >
          <Box
            className={`${styles.circle} ${
              sortOption === "newest" ? styles.circleSelected : ""
            }`}
          />
          ↓ Newest First
        </MenuItem>
      </Menu>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={rowsPerPage}
        totalItems={totalCount}
        // onPageChange={(page) => dispatch(setCurrentPage(page))}
        onPageChange={handlePageChange}
      />
      {/* Delete Modal Component */}
      <DeleteUserModal
        open={isDeleteModalOpen}
        onClose={() => dispatch(closeDeleteModal())}
        userId={selectedUserId?.toString() ?? ""}
        onDelete={() => {
          dispatch(closeDeleteModal());
        }}
        onDeleteSuccess={() =>
          dispatch(
            fetchUsers({
              axiosInstance,
              page: currentPage,
              limit: 5,
              filters: {
                search,
                status,
                usersOnboarded,
                roles: Array.isArray(roles) ? roles.join(",") : roles,
              },
              sort,
            })
          )
        }
      />
      <PermissionDialog
        open={permissionDialogOpen}
        onClose={() => setPermissionDialogOpen(false)}
        message={dialogMessage}
      />
      <FeedbackSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={() => dispatch(closeSnackbar())}
      />
    </div>
  );
};

export default UserManagementListView;
