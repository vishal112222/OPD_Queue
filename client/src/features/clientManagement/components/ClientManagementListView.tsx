import React, { useEffect } from "react";
import EnhancedTable from "../../../common/ui/EnhancedTable";
import { useDispatch, useSelector } from "react-redux";
import { AccountBalance, Delete, Edit } from "@mui/icons-material";
import { IconButton} from "@mui/material";
import Pagination from "../../../common/ui/Pagination";
import useClientManagementTable from "../hooks/useClientManagementTable";
import {
  deleteClient,
  fetchClients,
  setCurrentPage,
  setEditingClient, 
} from "../../../redux/clientManagementSlice";
import {
  closeDeleteModal,
  openDeleteModal,
} from "../../../redux/DeleteClientModalSlice";
import DeleteClientModal from "./DeleteClientModal";
import { RootState, AppDispatch } from "../../../redux/store";
import useAxios from "../../../api/useAxios";
import style from "../styles/ClientManagement.module.css";
import { Client } from "../../../redux/clientManagementSlice";  
import { openEditClientModal } from "../../../redux/EditClientSlice";

const ClientMangementListView: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();
  const { loading, error } = useSelector(
    (state: RootState) => state.clientManagement
  );
  const {
    totalPages,
    currentPage,
    rowsPerPage,
    isDeleteModalOpen,
    selectedClientId,
    setSelectedClientId,
    filteredClientData,
    paginatedData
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



  const handleEditClient = (client: Client) => {
    dispatch(setEditingClient(client));
    dispatch(openEditClientModal());
  };

  const handleDeleteClient = (clientId: number) => {
    setSelectedClientId(clientId);
    dispatch(openDeleteModal(true));
  };


  const columns = [
    {
      key: "clientName",
      header: "Client Name",
      render: (_:number, row:Client) =>  <div className={style.name}><AccountBalance/> {row.clientName}</div>
    },
    { key: "onboardDate", header: "Onboarding date" },
    { key: "lastUpdated", header: "Last updated" },
    { key: "clientPOC", header: "Client POC" },
    {
      key: "status",
      header: "Status",
      render: (_: number, row: Client) => (
        <div
          className={
            row.status === "Active" ? style.activeStatus : style.inactiveStatus
          }
        >
          {row.status === "Active" ? "Active" : "Inactive"}
        </div>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (_: number, row: Client) => (
        <>
          <IconButton onClick={() => handleEditClient(row)}>
            <Edit className={style.tableIcon} />
          </IconButton>
            <IconButton onClick={() => handleDeleteClient(row.clientId)}>
            <Delete className={style.tableIcon}/>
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
        clientId={selectedClientId ?? 0}
        onDelete={() => {
          if (selectedClientId) {
            dispatch(deleteClient(selectedClientId));
            dispatch(closeDeleteModal());
          }
        }}
      />
    </div>
  );
};

export default ClientMangementListView;
