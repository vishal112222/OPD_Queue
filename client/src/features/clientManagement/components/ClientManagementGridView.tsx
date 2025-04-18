import {
  Box,
  Card,
  Grid,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  CircularProgress,
  Divider,
} from "@mui/material";
import { MoreHoriz, Edit, Delete } from "@mui/icons-material";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../../redux/store";
import {
  // deleteClient,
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
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import { openEditClientModal, setClientId} from "../../../redux/AddNewClientSlice"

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



  const handleDeleteClient = (clientId: string) => {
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

    const handleEditClient = (client: Client) => {
      dispatch(openEditClientModal(client));
      dispatch(setClientId(client.clientId || ""));
    };

  return (
    <Grid container spacing={2} className={style.gridContainer}>
      {filteredClients.map((client: Client) => (
        <Grid item xs={12} sm={6} md={3} key={client.clientId}>
          <Card className={style.gridCard}>
            <div className={style.cardHeaderContainer}>
              <div className={style.cardContentContainer}>
                <AccountBalanceIcon/>
                <Typography variant="h2">{client.clientName}</Typography>
              </div>
              <Divider />
              <Box className={style.data}>
                <Typography variant="body1">
                  Client POC {" "}{client.pocName}
                </Typography>
              </Box>
              <Box className={style.data}>
                <Typography variant="body1">
                Last Update   {" "}{client.updateDtTime}
                </Typography>
              </Box>
              
             </div>
             <Divider />
            <div className={style.cardActions}>
            <div className={client.status === "inActive" ? style.inactiveStatusGrid : style.activeStatusGrid}>
            {client.status === "inActive" ? "Inactive" : "Active"}
          </div>
              <IconButton onClick={(event) => handleMenuOpen(event, client)}>
                <MoreHoriz />
              </IconButton>
            </div>
          </Card>
        </Grid>
      ))}

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={()=>selectedClient && handleEditClient(selectedClient)}>
          <Edit className={style.edit} /> Edit
        </MenuItem>
        <MenuItem
          onClick={() =>
            selectedClient?.clientId && handleDeleteClient(selectedClient.clientId)
          }
        >
          <Delete className={style.delete}/> Delete
        </MenuItem>
      </Menu>

      <DeleteClientModal
        open={isDeleteModalOpen}
        onClose={() => dispatch(closeDeleteModal())}
        clientId={selectedClientId ?? ""}
        onDelete={() => {
          if (selectedClientId) {
            // dispatch(deleteClient(selectedClientId));
            dispatch(closeDeleteModal());
          }
        }}
      />
    </Grid>
  );
};

export default ClientManagementGridView;
