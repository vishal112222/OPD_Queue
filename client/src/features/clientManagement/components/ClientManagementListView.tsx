import React, { useState } from "react";
import EnhancedTable from "../../../common/ui/EnhancedTable";
import { useDispatch, useSelector } from "react-redux";
import { Delete, Edit } from "@mui/icons-material";
import { IconButton, Switch, Tooltip } from "@mui/material";
import Pagination from "../../../common/ui/Pagination";
import useClientManagementTable from "../hooks/useClientManagementTable";
import {
  deleteClient,
  setCurrentPage,
  setEditingClient,
} from "../../../redux/clientManagementSlice";
import { openEditClientModal } from "../../../redux/EditClientSlice";
import {
  closeDeleteModal,
  openDeleteModal,
} from "../../../redux/DeleteClientModalSlice";
import DeleteClientModal from "./DeleteClientModal";
import { RootState } from "../../../redux/store";

interface Client {
  id: number;
  clientName: string;
  clientEmail: string;
  clientRole: string;
  clientDateJoined: string;
  clientLastLogin: string;
  clientStatus: string;
  clientPhone: string;
  clientAddress: string;
}

const ClientMangementListView: React.FC = () => {
  const dispatch = useDispatch();
  const { currentPageData, totalPages, currentPage, rowsPerPage, clients } =
    useClientManagementTable();
  const isDeleteModalOpen = useSelector(
    (state: RootState) => state.clientDeleteModal.isDeleteModalOpen
  );
  // const clientIdToDelete = useSelector((state: RootState) => state.clientManagement.clients);
  // console.log("clientIdToDelete", clientIdToDelete)

  const [selectedClientId, setSelectedClientId] = useState<number | null>(null);

  const handleEditClient = (client: Client) => {
    console.log("This is client from the handleEditClient", client);
    dispatch(setEditingClient(client)); // Save client to state
    dispatch(openEditClientModal()); // Open modal
  };

  const handleDeleteClient = (clientId: number) => {
    setSelectedClientId(clientId);
    dispatch(openDeleteModal());
  };

  const columns = [
    { key: "clientName", header: "Client Name" },
    { key: "clientEmail", header: "Client Email" },
    { key: "clientRole", header: "Client Role" },
    { key: "clientDateJoined", header: "Date Joined" },
    { key: "clientLastLogin", header: "Last Login" },
    {
      key: "clientStatus",
      header: "Status",
      render: (_: number, row: Client) => (
        <Tooltip title={row.clientStatus}>
          <Switch
            checked={row.clientStatus === "Active"}
            // disabled
            sx={{
              "& .MuiSwitch-switchBase.Mui-checked": {
                color: "green", // Thumb color when active
              },
              "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                backgroundColor: "green", // Track color when active
              },
            }}
          />
        </Tooltip>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (_: number, row: Client) => (
        <>
          <IconButton onClick={() => handleEditClient(row)}>
            <Edit />
          </IconButton>
          <IconButton
            onClick={() => {
              handleDeleteClient(row.id);
            }}
          >
            <Delete color="error" />
          </IconButton>
        </>
      ),
    },
  ];

  return (
    <div style={{ marginTop: "20px" }}>
      <EnhancedTable
        columns={columns}
        data={currentPageData}
        showCheckbox={true}
        idField="id"
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={rowsPerPage}
        totalItems={clients.length}
        onPageChange={(page) => dispatch(setCurrentPage(page))}
      />
      <DeleteClientModal
        open={isDeleteModalOpen}
        onClose={() => dispatch(closeDeleteModal())}
        clientId={selectedClientId}
        onDelete={() => {
          dispatch(deleteClient(selectedClientId));
          dispatch(closeDeleteModal());
        }}
      />
    </div>
  );
};

export default ClientMangementListView;
