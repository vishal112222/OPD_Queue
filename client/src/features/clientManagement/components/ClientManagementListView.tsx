import React, { useEffect } from "react";
import EnhancedTable from "../../../common/ui/EnhancedTable";
import { AccountBalance, Delete, Edit } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import Pagination from "../../../common/ui/Pagination";
import useClientManagementTable from "../hooks/useClientManagementTable";
import {
  fetchClients,
  setCurrentPage,
  // setEditingClient,
} from "../../../redux/clientManagementSlice";
import {
  closeDeleteModal,
  openDeleteModal,
} from "../../../redux/DeleteClientModalSlice";
import DeleteClientModal from "./DeleteClientModal";
import style from "../styles/ClientManagement.module.css";
import { Client } from "../../../redux/clientManagementSlice";
// import { openEditClientModal } from "../../../redux/EditClientSlice";

const ClientMangementListView: React.FC = () => {

  const {
    totalPages,
    currentPage,
    rowsPerPage,
    isDeleteModalOpen,
    selectedClientId,
    setSelectedClientId,
    filteredClientData,
    paginatedData,
    axiosInstance,
    dispatch,
    clients,
    loading,error
  } = useClientManagementTable();

  useEffect(() => {
    dispatch(fetchClients(axiosInstance));
  }, [dispatch]);

  if (loading) {
    return <div>Loading clients...</div>;
  }

  if (error) {
    return <div>Error loading clients: {error}</div>;
  }

  // const handleEditClient = (client: Client) => {
  //   dispatch(setEditingClient(client));
  //   dispatch(openEditClientModal());
  // };

  const handleDeleteClient = (clientId: string) => {
    // deleteClients(axiosInstance,clientId)
    setSelectedClientId(clientId);
    dispatch(openDeleteModal(true));
  };

  const columns = [
    {
      key: "clientName",
      header: "Client Name",
      render: (_: number, row: Client) => (
        <div className={style.name}>
          <AccountBalance /> {row.clientName}
        </div>
      ),
    },
    {
      key: "onboardDate",
      header: "Onboarding date",
      render: (_: number, row: Client) => (
        <div className={style.name}>
          {new Date(row.createDtTime).toLocaleString()}
        </div>
      ),
    },
    {
      key: "lastUpdated",
      header: "Last updated",
      render: (_: number, row: Client) => (
        <div className={style.name}>
          {row.updateDtTime ? new Date(row.updateDtTime).toLocaleString() : new Date(row.createDtTime).toLocaleString()}
        </div>
      ),
    },
    {
      key: "clientPOC",
      header: "Client POC",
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
            row.status === "active" ? style.activeStatus : style.inactiveStatus
          }
        >
          {row.status === "active" ? "Active" : "Inactive"}
        </div>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (_: number, row: Client) => (
        <>
          <IconButton onClick={() => {}}>
            <Edit className={style.tableIcon} />
          </IconButton>
          <IconButton
            onClick={() => row.clientId && handleDeleteClient(row.clientId)}
          >
            <Delete className={style.tableIcon} />
          </IconButton>
        </>
      ),
    },
  ];

  return (
    <div className={style.listView}>
      <EnhancedTable
        columns={columns}
        data={paginatedData}
        showCheckbox={false}
        idField="clientId"
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={rowsPerPage}
        totalItems={filteredClientData.length}
        onPageChange={(page) => dispatch(setCurrentPage(page))}
      />
      <DeleteClientModal
        open={isDeleteModalOpen}
        onClose={() => dispatch(closeDeleteModal())}
        clientId={selectedClientId ?? ""}
        onDelete={() => {
          if (selectedClientId) {
            dispatch(closeDeleteModal());
          }
        }}
      />
    </div>
  );
};

export default ClientMangementListView;
