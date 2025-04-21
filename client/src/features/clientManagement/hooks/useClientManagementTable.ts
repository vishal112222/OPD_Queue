import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import useAxios from "../../../api/useAxios";
import { Client, fetchClients, setCurrentPage } from "../../../redux/clientManagementSlice";
import { openEditClientModal, setClientId } from "../../../redux/AddNewClientSlice";
import { openDeleteModal, closeDeleteModal } from "../../../redux/DeleteClientModalSlice";

export const useClientManagementTable = () => {
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();

  // State from Redux
  const { 
    clients, 
    currentPage, 
    rowsPerPage, 
    search, 
    status, 
    loading, 
    error 
  } = useSelector((state: RootState) => state.clientManagement);
  
  const isDeleteModalOpen = useSelector(
    (state: RootState) => state.clientDeleteModal.isDeleteModalOpen
  );

  // Local state
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);

  type SnackbarSeverity = "success" | "error" | "info" | "warning";

  // Snackbar state
  interface SnackbarState {
    open: boolean;
    message: string;
    severity: SnackbarSeverity;
  }

  const [snackbar, setSnackbar] = useState<SnackbarState>({
    open: false,
    message: "",
    severity: "info"
  });

  // Filter clients based on search and status
  const filteredClientData = clients.filter((client) => {
    const matchesSearch = client.clientName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status ? client.status === status : true;
    return matchesSearch && matchesStatus;
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredClientData.length / rowsPerPage);
  const paginatedData = filteredClientData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // Menu handlers for grid view
  const handleMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    client: Client
  ) => {
    setAnchorEl(event.currentTarget);
    setSelectedClient(client);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedClient(null);
  };

    // Snackbar handlers
    const handleSnackbarClose = () => {
      setSnackbar({ ...snackbar, open: false });
    };
  
    const showSnackbar = (message: string, severity: SnackbarSeverity = "info") => {
      setSnackbar({
        open: true,
        message,
        severity
      });
    };

  // Edit and delete handlers
  const handleEditClient = (client: Client) => {
    dispatch(openEditClientModal(client));
    dispatch(setClientId(client.clientId || ""));
    handleMenuClose();
  };

  const handleDeleteClient = (clientId: string) => {
    setSelectedClientId(clientId);
    dispatch(openDeleteModal(true));
    handleMenuClose();
  };

  // Modal handlers
  const handleCloseDeleteModal = () => {
    dispatch(closeDeleteModal());
  };

  // Page change handler
  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page));
  };

  // Load clients on component mount
  const loadClients = () => {
    dispatch(fetchClients(axiosInstance));
  };

  return {
    // Data
    clients,
    filteredClientData,
    paginatedData,
    totalPages,
    currentPage,
    rowsPerPage,
    loading,
    error,
    
    // Grid view specific
    anchorEl,
    selectedClient,
    handleMenuOpen,
    handleMenuClose,
    
    // Common
    selectedClientId,
    setSelectedClientId,
    isDeleteModalOpen,
    search,
    status,
    dispatch,
    axiosInstance,

      // Snackbar
      snackbar,
      handleSnackbarClose,
      showSnackbar,
    
    // Actions
    handleEditClient,
    handleDeleteClient,
    handleCloseDeleteModal,
    handlePageChange,
    loadClients
  };
};

export default useClientManagementTable;