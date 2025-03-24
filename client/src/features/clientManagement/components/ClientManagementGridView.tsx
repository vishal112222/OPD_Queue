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
import style from "../styles/ClientManagement.module.css";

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
      <Box className={style.loadingContainer}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box className={style.errorContainer}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={2} className={style.gridContainer}>
      {filteredClients.map((client: Client) => (
        <Grid item xs={12} sm={6} md={3} key={client.clientId}>
          <Card className={style.gridCard}>
            <CardContent>
              <Box className={style.cardContentContainer}>
                <Typography variant="h2">{client.clientName}</Typography>
              </Box>
              <Typography variant="body2" className={style.emailText}>
                {client.email}
              </Typography>
              <Box className={style.date}>
                <Typography variant="body2">
                  Onboard Date:{" "}
                  {new Date(client.onboardDate).toLocaleDateString()}
                </Typography>
              </Box>
              <Typography variant="body2">Status: {client.status}</Typography>
            </CardContent>
            <CardActions className={style.cardActions}>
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
          <Edit className={style.edit} /> Edit
        </MenuItem>
        <MenuItem
          onClick={() =>
            selectedClient && handleDeleteClient(selectedClient.clientId)
          }
        >
          <Delete className={style.delete}/> Delete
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
