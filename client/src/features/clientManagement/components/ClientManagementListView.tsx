import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import EnhancedTable from "../../../common/ui/EnhancedTable";
import { ChevronsUpDown, Pencil, Trash2 } from "lucide-react";
import { IconButton } from "@mui/material";
import Pagination from "../../../common/ui/Pagination";
import useClientManagementTable from "../hooks/useClientManagementTable";
import DeleteClientModal from "./DeleteClientModal";
import style from "../styles/ClientManagement.module.css";
import {
  Client,
  setSort,
  setSortOption,
} from "../../../redux/clientManagementSlice";
import FeedbackSnackbar from "../../../common/ui/FeedbackSnackbar";
import useClientManagement from "../useClientManagement";
import SortMenu from "../../../common/ui/SortMenu";

const ClientManagementListView: React.FC = () => {
  const {
    totalPages,
    totalCount,
    currentPage,
    rowsPerPage,
    filteredClientData,
    loading,
    error,
    handleEditClient,
    handleDeleteClient,
    handleCloseDeleteModal,
    handlePageChange,
    isDeleteModalOpen,
    selectedClientId,
    loadClients,
    industry,
    industrySize,
    status,
    onboarding,
    search,

    dispatch,
  } = useClientManagementTable();

  const { sort, sortOption } = useSelector(
    (state: RootState) => state.clientManagement
  );

  // Get handleSnackbarClose from our hook, but get the snackbar state directly from Redux
  const { handleSnackbarClose } = useClientManagement();

  // Get snackbar state directly from Redux store
  const snackbar = useSelector(
    (state: RootState) => state.clientManagement.snackbar
  );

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
      name_asc: { clientName: "asc" },
      name_desc: { clientName: "desc" },
    };
    console.log("hskjlahshakh",sortMapping[value])
    dispatch(setSort(sortMapping[value] || {}));
    setAnchorEl(null);
  };

  useEffect(() => {
    loadClients();
  }, [industry, industrySize, status, currentPage, onboarding, search, sort]);

  if (loading) return <div>Loading clients...</div>;
  if (error) return <div>Error loading clients: {error}</div>;

  const columns = [
    {
      key: "clientName",
      header: (
        <div className={style.firstcolumn} onClick={handleSortClick}>
          Client Name
          <ChevronsUpDown size={16} className={style.sortIcon} />
        </div>
      ),
    },
    {
      key: "onboardDate",
      header: (
        <div className={style.firstcolumn} onClick={handleSortClick}>
          Onboarding Date
          <ChevronsUpDown size={16} className={style.sortIcon} />
        </div>
      ),
      render: (_: number, row: Client) => (
        <div className={style.name}>
          {new Date(row.createDtTime).toLocaleString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </div>
      ),
    },
    {
      key: "lastUpdated",
      header: (
        <div className={style.firstcolumn} onClick={handleSortClick}>
          Last Updated
          <ChevronsUpDown size={16} className={style.sortIcon} />
        </div>
      ),
      render: (_: number, row: Client) => (
        <div className={style.name}>
          {row.updateDtTime
            ? new Date(row.updateDtTime).toLocaleString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
            : new Date(row.createDtTime).toLocaleString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
        </div>
      ),
    },
    {
      key: "clientPOC",
      header: (
        <div className={style.firstcolumn} onClick={handleSortClick}>
          Client POC
          <ChevronsUpDown size={16} className={style.sortIcon} />
        </div>
      ),
      render: (_: number, row: Client) => (
        <div className={style.name}>{row.pocName}</div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (_: number, row: Client) => (
        <div
          className={
            row.status === "Inactive"
              ? style.inactiveStatus
              : style.activeStatus
          }
        >
          {row.status === "Inactive" ? "Inactive" : "Active"}
        </div>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (_: number, row: Client) => (
        <>
          <IconButton
            onClick={() => row.clientId && handleDeleteClient(row.clientId)}
          >
            <Trash2 className={style.tableIcon} size={18} strokeWidth={1.5} />
          </IconButton>

          <IconButton onClick={() => row && handleEditClient(row)}>
            <Pencil className={style.tableIcon} size={18} strokeWidth={1.5} />
          </IconButton>
        </>
      ),
    },
  ];

  return (
    <div className={style.listView}>
      <EnhancedTable
        columns={columns}
        data={filteredClientData}
        showCheckbox={false}
        idField="clientId"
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
      <DeleteClientModal
        open={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        clientId={selectedClientId ?? ""}
        onDelete={handleCloseDeleteModal}
      />
      <FeedbackSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={handleSnackbarClose}
      />
    </div>
  );
};

export default ClientManagementListView;
