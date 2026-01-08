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
import { IconButton } from "@mui/material";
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
import { ChevronsUpDown, Pencil, Trash2 } from "lucide-react";
import SortMenu from "../../../common/ui/SortMenu";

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

    const sortMapping: Record<string, Record<string, "asc" | "desc">> = {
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
          className={styles.firstcolumn}
          onClick={handleSortClick}
        >
          User Name
          <ChevronsUpDown size={16} className={styles.sortIcon} />
        </div>
      ),
    },
    { key: "roles", header: "Role" },
    { key: "mobileNumber", header: "Contact Number", render: (_: number, row: User) => <p>{row.mobileNumber || "N/A"} </p> },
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
                className={isInactive ? styles.iconButtonDisabled : styles.iconButton}
              >
                <Trash2
                  className={styles.tableIcon}
                  size={18}
                  strokeWidth={1.5}
                />
              </IconButton>
            )}

            <IconButton
              onClick={() => {
                if (!isInactive) handleEditUser(row);
                console.log("Row when clicking Edit:", row);
              }}
              disabled={isInactive}
              className={isInactive ? styles.iconButtonDisabled : styles.iconButton}
            >
              <Pencil
                className={styles.tableIcon}
                size={18}
                strokeWidth={1.5}
              />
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

      <SortMenu
        anchorEl={anchorEl}
        open={isSortMenuOpen}
        onClose={() => setAnchorEl(null)}
        sortOption={sortOption}
        onSelect={handleSortSelect}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={rowsPerPage}
        totalItems={totalCount}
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
