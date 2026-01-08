import React from "react";
import EnhancedTable from "../../../../common/ui/EnhancedTable";
import { Tooltip, IconButton, Typography } from "@mui/material";
import { useSalesScoping } from "./useSalesScoping";
import SalesScopingAddEdit from "./SalesScopingAddEdit";
import {
  setViewMode,
  setAddEditMode,
} from "../../../../redux/salesScopingSlice";
import PrimaryButton from "../../../../common/ui/PrimaryButton";
import { scopingQSTRNR } from "../../../../redux/projectManagementSlice";
import { ArrowRight, ChevronsUpDown, Play, Trash2 } from "lucide-react";
import styles from "./SalesScopingView.module.css";
import { setIsDetailsOpen } from "../../../../redux/projectViewSlice";
import SortMenu from "../../../../common/ui/SortMenu";
import { addQstnrId } from "../../../../redux/defineQstnrSlice";
import QstnrActionModal from "../../../QuestionnaireAdmin/QstnrAdmin/components/QstnrActionModal";
import FeedbackSnackbar from "../../../../common/ui/FeedbackSnackbar";

const SalesScopingView: React.FC = () => {
  // ⭐ ADDED: Sort menu states

  //   this is sorting end

  const {
    handleSend,
    navigate,
    isSortMenuOpen,
    sortOption,
    sortAnchorEl,
    setSortAnchorEl,
    handleSortIconClick,
    handleSortSelect,
    modalOpen,
    openModal,
    confirmAction,
    setModalOpen,
    userMap,
    viewMode,
    isDetailsVisible,
    dispatch,
    selectedRows,
    setSelectedRows,
    // scopingDataArray,
    selectedProjectScopingData,
    actionType,
    snackbarOpen,
    snackbarMessage,
    snackbarSeverity,
    handleSnackbarClose,
  } = useSalesScoping(5);

  const columns = [
    {
      key: "title",
      header: (
        <div
          className={styles.columnHeaderWithSort}
          onClick={handleSortIconClick}
        >
          <span>Scoping Questionnaire Name</span>
          <ChevronsUpDown size={18} className={styles.sortIcon} />
        </div>
      ),
    },
    {
      key: "createDtTime",
      header: (
        <div
          className={styles.columnHeaderWithSort}
          onClick={handleSortIconClick}
        >
          <span>Date Published</span>
          <ChevronsUpDown size={18} className={styles.sortIcon} />
        </div>
      ),
      render: (_: number, row: scopingQSTRNR) =>
        row.createDtTime?.split("T")[0] ?? "",
    },
    {
      key: "lastUpdated",
      header: (
        <div
          className={styles.columnHeaderWithSort}
          onClick={handleSortIconClick}
        >
          <span>Last Updated</span>
          <ChevronsUpDown size={18} className={styles.sortIcon} />
        </div>
      ),
      render: (_: number, row: scopingQSTRNR) =>
        row.createDtTime?.split("T")[0] ?? "",
    },
    {
      key: "createdBy",
      header: "Created By",
      render: (_: number, row: scopingQSTRNR) =>
        row.createdBy ? userMap[row.createdBy] || "Loading..." : "Unknown",
    },
    {
      key: "actions",
      header: "Action",
      render: (_: unknown, row: { id: string }) => (
        <>
          <Tooltip title="Delete" className={styles.actionbtn}>
            <IconButton size="small">
              <Trash2
                onClick={() => {
                  openModal("delete", row.id);
                }}
                size={18}
                strokeWidth={1.5}
                color="black"
                className={styles.playtrashicon}
              />
            </IconButton>
          </Tooltip>
          <Tooltip title="Preview">
            <IconButton size="small">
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
                className={styles.playtrashicon}
              />
            </IconButton>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      {viewMode === "VIEW" && (
        <div>
          <Typography className={styles.titlequest}>Questionnaire</Typography>
          <EnhancedTable
            columns={columns}
            data={selectedProjectScopingData || []}
            showCheckbox={false}
            selectedRows={selectedRows}
            onRowSelect={setSelectedRows}
            idField="id"
          />

          {/* ⭐ ADDED: Sort menu */}
          <SortMenu
            anchorEl={sortAnchorEl}
            open={isSortMenuOpen}
            onClose={() => setSortAnchorEl(null)}
            sortOption={sortOption}
            onSelect={handleSortSelect}
          />
          <QstnrActionModal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            onConfirm={confirmAction}
            actionType={actionType}
          />

          {/* Add existing link */}
          <div className={styles.bottomBar}>
            <div
              className={styles.addExisting}
              onClick={() => {
                dispatch(setViewMode("ADD_EDIT"));
                dispatch(setAddEditMode("ADD_EXISTING"));
                dispatch(setIsDetailsOpen(!isDetailsVisible));
              }}
            >
              + Add existing questionnaire
            </div>
          </div>

          {/* Send button at bottom */}
          <div className={styles.sendWrapper}>
            <PrimaryButton
              onClick={handleSend}
              children="Send"
              endIcon={<ArrowRight className={styles.arrow} />}
            />
          </div>
        </div>
      )}

      {viewMode === "ADD_EDIT" && (
        <div>
          <SalesScopingAddEdit />
        </div>
      )}
      <FeedbackSnackbar
        open={snackbarOpen}
        onClose={handleSnackbarClose}
        severity={snackbarSeverity}
        message={snackbarMessage}
      />
    </div>
  );
};

export default SalesScopingView;
