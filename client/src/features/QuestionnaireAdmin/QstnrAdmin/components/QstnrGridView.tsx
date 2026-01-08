import { useEffect, useState } from "react";
import {
  Card,
  Grid,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Box,
  Divider,
  Snackbar,
} from "@mui/material";
import {
  MoreHoriz,
  Edit,
  Delete,
  ContentCopy,
  PlayArrow,
} from "@mui/icons-material";

import styles from "./QstnrGridView.module.css";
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
    qstnrList = [],
    handleEdit,
    handleDelete,
    handleDuplicate,
    handlePageChange,
    currentPage,
    totalPages,
    totalCount,
  } = useQstnrAdmin();

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const axiosInstance = useAxios();
  const filtersState = useSelector((state: RootState) => state.qstnrFilters);

  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [selectedItem, setSelectedItem] = useState<{
    id: number;
    title: string;
    complianceType: string;
    createDtTime: string;
    updateDtTime: string;
    status: string;
    phase: string;
  } | null>(null);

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
  }, [axiosInstance, currentPage, dispatch, filtersState]);

  const handleMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    item: {
      id: number;
      title: string;
      complianceType: string;
      createDtTime: string;
      updateDtTime: string;
      status: string;
      phase: string;
    }
  ) => {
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
      if (!selectedItem) return;

      if (actionType === "delete") {
        handleDelete(selectedItem.id.toString());
        setSnackbarMessage("Questionnaire deleted successfully");
      } else {
        handleDuplicate(selectedItem.id.toString());
        setSnackbarMessage("Questionnaire duplicated successfully");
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

  return (
    <>
      <Grid container className={styles.gridContainer}>
        {qstnrList?.map(
          (item: {
            id: number;
            title: string;
            complianceType: string;
            createDtTime: string;
            updateDtTime: string;
            status: string;
            phase: string;
          }) => (
            <Grid item className={styles.gridcardContainer} key={item.id}>
              <Card className={styles.gridCard}>
                {/* Header */}
                <div className={styles.headerContainer}>
                  <div className={styles.contentHeader}>
                    <Typography variant="h3">{item.title}</Typography>
                  </div>

                  <Divider />

                  <div className="dataContainer">
                    <Box className={styles.data}>
                      <Typography variant="body1">
                        Compliance: {item.complianceType}
                      </Typography>
                    </Box>

                    <Box className={styles.data}>
                      <Typography variant="body1">
                        Date Published: {formatDate(item.createDtTime)}
                      </Typography>
                    </Box>

                    <Box className={styles.data}>
                      <Typography variant="body1">
                        Last Updated On:{" "}
                        {(() => {
                          const updated = item.updateDtTime
                            ? new Date(item.updateDtTime)
                            : null;
                          const created = new Date(item.createDtTime);

                          const formatted =
                            updated && !isNaN(updated.getTime())
                              ? updated.toLocaleDateString("en-GB", {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                })
                              : created.toLocaleDateString("en-GB", {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                });

                          return formatted;
                        })()}
                      </Typography>
                    </Box>
                  </div>
                </div>

                <Divider />

                {/* Footer */}
                <div className={styles.cardActions}>
                  <div
                    className={
                      item.status === "Published"
                        ? styles.activeStatusGrid
                        : styles.inactiveStatusGrid
                    }
                  >
                    {item.status === "Published" ? "Pubished" : "Draft"}
                  </div>

                  <IconButton onClick={(e) => handleMenuOpen(e, item)}>
                    <MoreHoriz />
                  </IconButton>
                </div>
              </Card>
            </Grid>
          )
        )}

        {/* Menu */}
        <Menu
          anchorEl={menuAnchor}
          open={Boolean(menuAnchor)}
          onClose={handleMenuClose}
        >
          <MenuItem
            onClick={() => {
              if (selectedItem) {
                handleEdit(selectedItem.id.toString());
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
                dispatch(addQstnrId(selectedItem.id.toString()));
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
            <Delete fontSize="small" className={styles.delete} /> Delete
          </MenuItem>
        </Menu>

        <QstnrActionModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onConfirm={confirmAction}
          actionType={actionType}
        />

        <Snackbar
          open={snackbarOpen}
          autoHideDuration={4000}
          onClose={() => setSnackbarOpen(false)}
          message={snackbarMessage}
        />
      </Grid>

      {/* Pagination OUTSIDE grid (same as Client Grid) */}
      <div className={styles.pagination}>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={5}
          totalItems={totalCount}
          onPageChange={handlePageChange}
        />
      </div>
    </>
  );
};

export default QstnrGridView;
