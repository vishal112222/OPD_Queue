import React, { useEffect, useState } from "react";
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
import useAxios from "../../../api/useAxios";

interface Client {
  clientId: number;
  clientName: string;
  onboardDate: string;
  location: string;
  email: string;
  address: string;
  status: string;
}

const ClientMangementListView: React.FC = () => {
  const dispatch = useDispatch();
  const axiosInstance = useAxios();

  const { search, status } = useSelector((state: RootState) => state.clientManagement);
  const { currentPageData, totalPages, currentPage, rowsPerPage, clients } =
    useClientManagementTable();
  const isDeleteModalOpen = useSelector(
    (state: RootState) => state.clientDeleteModal.isDeleteModalOpen
  );

  const [selectedClientId, setSelectedClientId] = useState<number | null>(null);
  const [clientData, setClientData] = useState<Client[]>([]);

  const fetchUsers = async () => {
    try {
      const response = await axiosInstance.get("api/client/all-client", {
        withCredentials: true,
      });
      console.log("Fetched Users:", response.data);
      setClientData(response.data); // Store the fetched data in state
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [axiosInstance]);


  const filteredClientData = clientData.filter((client) => {
    const matchesSearch = client.clientName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status ? client.status === status : true;
    return matchesSearch && matchesStatus;
  });

  // Pagination logic
  const paginatedData = filteredClientData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleEditClient = (client: Client) => {
    console.log("This is client from the handleEditClient", client);
    dispatch(setEditingClient(client));
    dispatch(openEditClientModal());
  };

  const handleDeleteClient = (clientId: number ) => {
    setSelectedClientId(clientId);
    dispatch(openDeleteModal());
  };

  const columns = [
    { key: "clientName", header: "Client Name" },
    { key: "email", header: "Client Email" },
    { key: "onboardDate", header: "Onboard Date" },
    { key: "location", header: "Location" },
    { key: "address", header: "Address" },
    {
      key: "status",
      header: "Status",
      render: (_: number, row: Client) => (
        <Tooltip title={row.status}>
          <Switch
            checked={row.status === "Active"}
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
              handleDeleteClient(row.clientId);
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
        data={paginatedData}
        showCheckbox={true}
        idField="id"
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
