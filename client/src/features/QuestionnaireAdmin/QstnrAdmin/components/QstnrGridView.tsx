import { useEffect, useState } from "react";
import {
  Card,
  Grid,
  Typography,
  CardActions,
  IconButton,
  Menu,
  MenuItem,
  Box,
  Divider,
  CircularProgress,
  Snackbar,
} from "@mui/material";
import {
  MoreHoriz,
  Edit,
  Delete,
  ContentCopy,
  PlayArrow,
} from "@mui/icons-material";

import styles from "../QstnrAdmin.module.css"

import { useQstnrAdmin } from "../useQstnrAdmin";
import { RootState, AppDispatch } from "../../../../redux/store";
import { useDispatch, useSelector } from "react-redux";
import useAxios from "../../../../api/useAxios";

import {
  clearQstnr,
  getQstnrThunk,
  addQstnrId,
  setSelectedQstnrName,
  setQstnrPhase,
} from "../../../../redux/defineQstnrSlice";

import QstnrActionModal from "./QstnrActionModal";
import Pagination from "../../../../common/ui/Pagination";
import { useNavigate } from "react-router-dom";

const QstnrGridView = () => {
  const {
    qstnrList,
    handleEdit,
    handleDelete,
    handleDuplicate,
    handlePageChange,
    currentPage,
    totalPages,
    totalCount,
    loading,
    error,
  } = useQstnrAdmin();

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const axiosInstance = useAxios();
  const filtersState = useSelector((state: RootState) => state.filters);

  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [actionType, setActionType] = useState<"delete" | "duplicate">(
    "delete"
  );

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  useEffect(() => {
    dispatch(
      getQstnrThunk({
        filters: filtersState,
        axiosInstance,
        currentPage,
        limit: 5,
      })
    );
  }, [currentPage, filtersState]);

  const handleMenuOpen = (event: any, item: number) => {
    setMenuAnchor(event.currentTarget);
    setSelectedItem(item);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
  };

  const openActionModal = (type: "delete" | "duplicate") => {
    setActionType(type);
    setModalOpen(true);
    handleMenuClose();
  };

  const confirmAction = () => {
    try {
      if (selectedItem) {
        if (actionType === "delete") {
          handleDelete(selectedItem.id);
          setSnackbarMessage("Questionnaire deleted successfully");
        } else {
          handleDuplicate(selectedItem.id);
          setSnackbarMessage("Questionnaire duplicated successfully");
        }
      }

      setModalOpen(false);
      setSnackbarOpen(true);

      dispatch(clearQstnr());
      dispatch(
        getQstnrThunk({
          filters: filtersState,
          axiosInstance,
          currentPage,
          limit: 5,
        })
      );
    } catch {
      setSnackbarMessage(`Failed to ${actionType} questionnaire`);
      setSnackbarOpen(true);
    }
  };

  const formatDate = (value: string) => {
    if (!value) return "—";
    const date = new Date(value);
    if (isNaN(date.getTime())) return "—";

    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <Box display="flex"       justifyContent="center"
       minHeight="200px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box display="flex" justifyContent="center" minHeight="200px">
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={2} sx={{ mt: 2 }} className={styles.gridContainer}>
      {qstnrList?.map((item) => (
        <Grid item xs={12} sm={6} md={3} key={item.id}>
          <Card className={styles.gridCard}>
            {/* Header */}
            <div className={styles.cardHeaderContainer}>
              <div className={styles.cardContentContainer}>
                <Typography variant="h2">{item.title}</Typography>
              </div>

              <Divider />

              {/* Body Fields */}
              <Box className={styles.data}>
                <Typography variant="body2">
                  Compliance: {item.complianceType}
                </Typography>
              </Box>

              <Box className={styles.data}>
                <Typography variant="body2">
                  Date Published: {formatDate(item.createDtTime)}
                </Typography>
              </Box>

              <Box className={styles.data}>
                <Typography variant="body2">
                  Last Updated: {formatDate(item.updateDtTime)}
                </Typography>
              </Box>
            </div>

            <Divider />

            {/* Footer */}
            <CardActions className={styles.cardActions}>
              <div
                className={
                  item.status === "Active"
                    ? styles.activeStatusGrid
                    : styles.inactiveStatusGrid
                }
              >
                {item.status}
              </div>

              <IconButton onClick={(e) => handleMenuOpen(e, item)}>
                <MoreHoriz />
              </IconButton>
            </CardActions>
          </Card>
        </Grid>
      ))}

      {/* Menu Actions (same as ProjectManagementGridView) */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleMenuClose}
      >
        <MenuItem
          onClick={() => {
            if (selectedItem) {
              handleEdit(selectedItem.id);
              dispatch(setSelectedQstnrName(selectedItem.title));
              dispatch(setQstnrPhase(selectedItem.phase));
            }
            handleMenuClose();
          }}
        >
          <Edit fontSize="small" /> Edit
        </MenuItem>

        <MenuItem
          onClick={() => {
            if (selectedItem) {
              dispatch(addQstnrId(selectedItem.id));
              navigate(
                `/landing/qstn-preview?questionnaireId=${selectedItem.id}`
              );
            }
            handleMenuClose();
          }}
        >
          <PlayArrow fontSize="small" /> Preview
        </MenuItem>

        <MenuItem onClick={() => openActionModal("duplicate")}>
          <ContentCopy fontSize="small" /> Duplicate
        </MenuItem>

        <MenuItem onClick={() => openActionModal("delete")}>
          <Delete fontSize="small" className={styles.deleteIcon} /> Delete
        </MenuItem>
      </Menu>

      <QstnrActionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={confirmAction}
        actionType={actionType}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalCount}
        pageSize={5}
        onPageChange={handlePageChange}
      />

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        message={snackbarMessage}
      />
    </Grid>
  );
};

export default QstnrGridView;
