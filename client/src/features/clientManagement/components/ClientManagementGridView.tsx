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
  CardActions,
} from "@mui/material";
import { MoreHoriz } from "@mui/icons-material";
import { Pencil, Trash2 } from "lucide-react";
import useClientManagementTable from "../hooks/useClientManagementTable";
import DeleteClientModal from "./DeleteClientModal";
import { Client } from "../../../redux/clientManagementSlice";
import style from "../styles/ClientManagement.module.css";
import FeedbackSnackbar from "../../../common/ui/FeedbackSnackbar";
import useClientManagement from "../useClientManagement";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import Pagination from "../../../common/ui/Pagination";
import { useEffect } from "react";

const ClientManagementGridView = () => {
  const {
    filteredClientData,
    loading,
    error,
    anchorEl,
    selectedClient,
    selectedClientId,
    isDeleteModalOpen,
    handleMenuOpen,
    handleMenuClose,
    handleEditClient,
    handleDeleteClient,
    handleCloseDeleteModal,
    currentPage,
    totalPages,
    rowsPerPage,
    totalCount,
    handlePageChange,
    loadClients,
    industrySize,
    onboarding,
    search,
    industry,
  } = useClientManagementTable();

  const { sort } = useSelector((state: RootState) => state.clientManagement);

  const formatDate = (iso: string | number | Date) =>
    new Date(iso).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const { handleSnackbarClose } = useClientManagement();
  const snackbar = useSelector(
    (state: RootState) => state.clientManagement.snackbar
  );

  useEffect(() => {
    loadClients();
  }, [industry, industrySize, onboarding, currentPage, search, sort]);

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
    <>
      <Grid container className={style.gridContainer}>
        {filteredClientData.map((client: Client) => (
          <Grid item className={style.gridcardContainer} key={client.clientId}>
            <Card className={style.gridCard}>
              <div className={style.cardHeader}>
                <div className={style.contentHeader}>
                  <Typography variant="h3" className={style.cardTitle}>
                    {client.clientName}
                  </Typography>
                </div>
              </div>
              <Divider />
              <div className={style.cardContent}>
                <Box className={style.data}>
                  <Typography variant="body1" className={style.dataText}>
                    Onboarding Date:{" "}
                    <span className={style.dateValue}>
                      {formatDate(client.createDtTime)}
                    </span>
                  </Typography>
                </Box>
                <Box className={style.data}>
                  <Typography variant="body1" className={style.dataText}>
                    Last Updated:{" "}
                    <span className={style.dateValue}>
                      {formatDate(client.updateDtTime || client.createDtTime)}
                    </span>
                  </Typography>
                </Box>
                <Box className={style.data}>
                  <Typography variant="body1" className={style.dataText}>
                    Client POC:{" "}
                    <span className={style.dateValue}>{client.pocName}</span>
                  </Typography>
                </Box>
              </div>
              <Divider />
              <div className={style.activeCardSize}>
                <CardActions className={style.cardActions}>
                  <div
                    className={
                      client.status === "Inactive"
                        ? style.inactiveStatusGrid
                        : style.activeStatusGrid
                    }
                  >
                    {client.status === "Inactive" ? "Inactive" : "Active"}
                  </div>

                  <IconButton
                    onClick={(event) => handleMenuOpen(event, client)}
                  >
                    <MoreHoriz />
                  </IconButton>
                </CardActions>
              </div>
            </Card>
          </Grid>
        ))}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
        >
          <MenuItem
            onClick={() => selectedClient && handleEditClient(selectedClient)}
            className={style.menuItem}
          >
            <Pencil size={18} className={style.editIcon} />
            <span className={style.menuText}>Edit</span>
          </MenuItem>

          <MenuItem
            onClick={() =>
              selectedClient?.clientId &&
              handleDeleteClient(selectedClient.clientId)
            }
            className={style.menuItem}
          >
            <Trash2 size={18} className={style.deleteIcon} />
            <span className={style.menuText}>Delete</span>
          </MenuItem>
        </Menu>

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
      </Grid>
      <div className={style.pagination}>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={rowsPerPage}
          totalItems={totalCount}
          onPageChange={handlePageChange}
        />
      </div>
    </>
  );
};

export default ClientManagementGridView;
