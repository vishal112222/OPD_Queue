import { IconButton, Snackbar, Typography } from "@mui/material";
import { CopyPlus } from "lucide-react";
import { Play, Pencil, Trash } from "lucide-react";
import { EnhancedTable } from "../../../../common/ui/EnhancedTable";
import Pagination from "../../../../common/ui/Pagination";
import { useQstnrAdmin } from "../useQstnrAdmin";
import styles from "../QstnrAdmin.module.css";
import { useState } from "react";
import QstnrActionModal from "./QstnrActionModal";
import { useDispatch, useSelector } from "react-redux";
import {
  addQstnrId,
  clearQstnr,
  getQstnrThunk,
  setQstnrPhase,
  setSelectedQstnrName,
} from "../../../../redux/defineQstnrSlice";
import { AppDispatch, RootState } from "../../../../redux/store";
import useAxios from "../../../../api/useAxios";
import { useNavigate } from "react-router-dom";
const QstnrListView = () => {
  const {
    qstnrList,
    handleEdit,
    handlePageChange,
    currentPage,
    selectedRows,
    setSelectedRows,
    handleDelete,
    handleDuplicate,
    totalPages,
    totalCount,
  } = useQstnrAdmin();
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [actionType, setActionType] = useState<"delete" | "duplicate">(
    "delete"
  );
  const [selectedQstnrId, setSelectedQstnrId] = useState<string | null>(null);
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();
  const filtersState = useSelector((state: RootState) => state.qstnrFilters);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const openModal = (type: "delete" | "duplicate", id: string) => {
    setSelectedQstnrId(id);
    setActionType(type);
    setModalOpen(true);
  };

  const confirmAction = () => {
    try {
      if (selectedQstnrId) {
        if (actionType === "delete") {
          handleDelete(selectedQstnrId);
          setSnackbarMessage("Questionnaire deleted successfully");
        } else {
          handleDuplicate(selectedQstnrId);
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
    } catch (error) {
      setSnackbarMessage(`Failed to ${actionType} questionnaire`);
      setSnackbarOpen(true);
      console.error(`Error performing ${actionType} action:`, error);
    }
  };
  // Calculate new total count and pages

  const columns = [
    {
      key: "title",
      header: "Name",
    },
    {
      key: "complianceType",
      header: "Compliance",
      render: (value: string) => (
        <Typography color="primary">{value}</Typography>
      ),
    },
    {
      key: "phase",
      header: "Questionnaire Type",
    },
    {
      key: "createDtTime",
      header: "Date Published",
      render: (value: string) => {
        const date = new Date(value);
        const isValidDate = !isNaN(date.getTime());

        return (
          <Typography>
            {isValidDate
              ? date.toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
              : "—"}{" "}
            {/* or "" or "N/A" */}
          </Typography>
        );
      },
    },
    {
      key: "updateDtTime",
  header: "Last Updated On",
  render: (_: string, row: any) => {

    const updated = row.updateDtTime ? new Date(row.updateDtTime) : null;
    const created = new Date(row.createDtTime);

    const formatted = updated && !isNaN(updated.getTime())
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

    return <Typography>{formatted}</Typography>;
  }
    },

    {
      key: "status",
      header: "Status",
    },
    // { key: "__v", header: "Version" },
    {
      key: "actions",
      header: "Actions",
      render: (
        _: unknown,
        row: { id: string; phase: string; title: string }
      ) => (
        <div style={{ display: "flex", justifyItems: "stretch", alignItems: "center", gap: 17 }}>
          <Pencil
            onClick={(e) => {
              e.stopPropagation();
              handleEdit(row.id);
              dispatch(setSelectedQstnrName(row.title));
              dispatch(setQstnrPhase(row.phase));
            }}
            size={18}
            strokeWidth={1.5}
            color="black"
            style={{ cursor: "pointer",  marginRight: 8 }}
          />
          <Play
            onClick={(e) => {
              e.stopPropagation();
              dispatch(addQstnrId(row.id));
              setTimeout(() => {
                navigate(`/landing/qstn-preview?questionnaireId=${row.id}`);
              }, 100);
            }}
            size={18}
            strokeWidth={1.5}
            color="black"
            style={{ cursor: "pointer", marginRight: 8 }}
          />
          <IconButton
            onClick={() => {
              openModal("duplicate", row.id);
              console.log("Add clicked");
            }}
            
            style={{ cursor: "pointer", marginRight: 8 }}
          >
            <CopyPlus size={18} color="black" strokeWidth={1.5} />
          </IconButton>
          <Trash
            onClick={() => {
              openModal("delete", row.id);
            }}
            size={18}
            strokeWidth={1.5}
            color="black"
            style={{ cursor: "pointer" }}
          />
        </div>
      ),
    },
  ];

  return (
    <div className={styles.qstnrListViewContainer}>
      <EnhancedTable
        columns={columns}
        data={qstnrList}
        selectedRows={selectedRows}
        onRowSelect={setSelectedRows}
        idField="id"
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={5}
        totalItems={totalCount}
        onPageChange={handlePageChange}
      />
      <QstnrActionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={confirmAction}
        actionType={actionType}
      />
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={5000}
        onClose={() => setSnackbarOpen(false)}
        message={snackbarMessage}
      />
    </div>
  );
};

export default QstnrListView;
