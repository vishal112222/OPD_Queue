import {
  Box,
  Card,
  CardActions,
  CardContent,
  Grid,
  IconButton,
  Menu,
  MenuItem,
  Switch,
  Typography,
  CircularProgress,
} from "@mui/material";
import { MoreVert as MoreVertIcon, Edit, Delete } from "@mui/icons-material";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../../redux/store";
import {
  deleteClient,
  fetchClients,
} from "../../../redux/clientManagementSlice";
import DeleteClientModal from "./DeleteClientModal";
import {
  closeDeleteModal,
  openDeleteModal,
} from "../../../redux/DeleteClientModalSlice";
import useAxios from "../../../api/useAxios";
import { Client } from "../../../redux/clientManagementSlice";
import useClientManagementGridView from "../hooks/useClientManagementGridView";
const ClientManagementGridView = () => {
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();

  const error = useSelector((state: RootState) => state.clientManagement.error);
  const {
    handleMenuClose,
    anchorEl,
    isDeleteModalOpen,
    loading,
    selectedClient,
    selectedClientId,
    setSelectedClientId,
    clients,
    search,
    status,
    handleMenuOpen,
  } = useClientManagementGridView();

  useEffect(() => {
    dispatch(fetchClients(axiosInstance));
  }, [dispatch, axiosInstance]);

  const filteredClients = clients.filter((client: Client) => {
    return (
      client.clientName.toLowerCase().includes(search.toLowerCase()) &&
      (status ? client.status === status : true)
    );
  });

  //   const handleEditClient = () => {
  //     if (selectedClient) {
  //       dispatch(setEditingClient(selectedClient));
  //       dispatch(openEditClientModal());
  //     }
  //     handleMenuClose();
  //   };

  const handleDeleteClient = (clientId: number) => {
    setSelectedClientId(clientId);
    dispatch(openDeleteModal(true));
    handleMenuClose();
  };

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
    <Grid container spacing={2} sx={{ mt: 2 }}>
      {filteredClients.map((client: Client) => (
        <Grid item xs={12} sm={6} md={3} key={client.clientId}>
          <Card
            sx={{
              borderRadius: "8px",
              boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
              backgroundColor: "#fff",
              height: "100%",
            }}
          >
            <CardContent>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 3, mb: 2 }}
              >
                <Typography
                  variant="h6"
                  sx={{ fontWeight: "bold", mb: 1, fontSize: "1rem" }}
                >
                  {client.clientName}
                </Typography>
              </Box>
              <Typography
                variant="body2"
                sx={{
                  display: "inline",
                  backgroundColor: "#e0f7ff",
                  color: "#007bff",
                  borderRadius: "16px",
                  padding: "2px 8px",
                  fontSize: "0.75rem",
                }}
              >
                {client.email}
              </Typography>
              <Typography variant="body2" sx={{ mt: 2 }}>
                Onboard Date:{" "}
                {new Date(client.onboardDate).toLocaleDateString()}
              </Typography>
              <Typography variant="body2">Status: {client.status}</Typography>
            </CardContent>
            <CardActions
              sx={{ display: "flex", justifyContent: "space-between" }}
            >
              <Switch
                checked={client.status === "Active"}
                sx={{
                  "& .MuiSwitch-switchBase.Mui-checked": { color: "green" },
                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                    backgroundColor: "green",
                  },
                }}
              />
              <IconButton onClick={(event) => handleMenuOpen(event, client)}>
                <MoreVertIcon />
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
        <MenuItem>
          <Edit fontSize="small" sx={{ mr: 1 }} /> Edit
        </MenuItem>
        <MenuItem
          onClick={() =>
            selectedClient && handleDeleteClient(selectedClient.clientId)
          }
        >
          <Delete fontSize="small" sx={{ mr: 1, color: "red" }} /> Delete
        </MenuItem>
      </Menu>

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
    </Grid>
  );
};

export default ClientManagementGridView;
