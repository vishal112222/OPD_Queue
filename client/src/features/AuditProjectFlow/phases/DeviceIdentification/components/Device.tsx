import styles from "./Device.module.css";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

import EnhancedTable from "../../../../../common/ui/EnhancedTable";
import { Tooltip, IconButton, Snackbar, Alert } from "@mui/material";
import { useDeviceIdentification } from "../useDeviceIdentificationView";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import { device } from "../../../../../redux/projectManagementSlice";
import Modal from "@mui/material/Modal";
import { useState } from "react";
import { ArrowRight, ChevronsUpDown, Play, Trash2, X } from "lucide-react";
import SortMenu from "../../../../../common/ui/SortMenu";
import {
  setModalOpen,
  setSort,
} from "../../../../../redux/deviceIdentificationSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addQstnrId } from "../../../../../redux/defineQstnrSlice";
import Pagination from "../../../../../common/ui/Pagination";

const Device: React.FC = () => {
  const {
    handleDeleteClick,
    deleteId,
    setDeleteId,
    confirmDelete,
    devices,
    handleSendClick,
    snackbar,
    setSnackbar,
    openQstnModal,
    setOpenQstnModal,
    qstnList,
    qstnLoading,
    qstnError,
    qstnIndex,
    setQstnIndex,
    currentPage,
    totalPages,
    rowsPerPage,
    totalCount,
    handlePageChange,
    selectedProject
  } = useDeviceIdentification();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // State for send modal
  const [openSendModal, setOpenSendModal] = useState(false);

  const handleSendModalClick = (sendType: "latest" | "all") => {
    handleSendClick(sendType);
    setOpenSendModal(false);
  };

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [sortOption, setSortOption] = useState<string>("");
  const [sortColumn, setSortColumn] = useState<string>("");

  const isSortOpen = Boolean(anchorEl);

  const handleSortClick = (
    event: React.MouseEvent<HTMLElement>,
    columnKey: string
  ) => {
    setSortColumn(columnKey);
    setAnchorEl(event.currentTarget);
  };
  const handleSortSelect = (value: string) => {
    setSortOption(value);

    if (value === "name_asc") {
      dispatch(setSort({ [sortColumn]: "asc" }));
    } else if (value === "name_desc") {
      dispatch(setSort({ [sortColumn]: "desc" }));
    } else if (value === "oldest") {
      dispatch(setSort({ [sortColumn]: "asc" })); //createDtTime
    } else if (value === "newest") {
      dispatch(setSort({ [sortColumn]: "desc" })); //createDtTime
    }

    setAnchorEl(null);
  };

  const columns = [
    {
      key: "deviceType",
      header: (
        <div
          className={styles.sortHeader}
          onClick={(e) => handleSortClick(e, "deviceType")}
        >
          Asset Category
          <ChevronsUpDown size={16} className={styles.sortIcon} />
        </div>
      ),
    },
    {
      key: "questionnaireTitle",
      header: (
        <div
          className={styles.sortHeader}
          onClick={(e) => handleSortClick(e, "questionnaireTitle")}
        >
          Questionnaire Name
          <ChevronsUpDown size={16} className={styles.sortIcon} />
        </div>
      ),
    },
    {
      key: "deviceRefName",
      header: (
        <div
          className={styles.sortHeader}
          onClick={(e) => handleSortClick(e, "deviceRefName")}
        >
          Asset Reference Name
          <ChevronsUpDown size={16} className={styles.sortIcon} />
        </div>
      ),
    },
    {
      key: "assessorName",
      header: (
        <div
          className={styles.sortHeader}
          onClick={(e) => handleSortClick(e, "assessorName")}
        >
          AE Assessor Name
          <ChevronsUpDown size={16} className={styles.sortIcon} />
        </div>
      ),
      render: (
        stakeholders: string | null | undefined = "N/A",
        row: device
      ) => {
        const getInitials = (name: string) => {
          const parts = name.trim().split(" ");
          return parts.length > 1
            ? parts[0][0].toUpperCase() + parts[1][0].toUpperCase()
            : parts[0][0].toUpperCase();
        };
        const stakeholderList =
          typeof stakeholders === "string" && stakeholders.trim() !== ""
            ? stakeholders.split(",").map((s) => s.trim())
            : [];
        return (
          <div className={styles.stakeholders}>
            {stakeholderList.length > 0 ? (
              stakeholderList.map((name, index) => (
                <span key={index} className={styles.stakeholder}>
                  {getInitials(name)}
                </span>
              ))
            ) : (
              <span className={styles.stakeholder}>N/A</span>
            )}
            <p>{row.assessorName}</p>
          </div>
        );
      },
    },
    {
      key: "questionnaireSent",
      header: (
        <div
          className={styles.sortHeader}
          onClick={(e) => handleSortClick(e, "questionnaireSent")}
        >
          Questionnaire sent
          <ChevronsUpDown size={16} className={styles.sortIcon} />
        </div>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (_: number, row: device) => (
        <>
          <Tooltip title="Delete">
            <IconButton
              size="small"
              onClick={() => handleDeleteClick(row.deviceRefName ?? "")}
            >
              <Trash2 />
            </IconButton>
          </Tooltip>
          <Tooltip title="Play">
            <IconButton
              size="small"
              // onClick={() => handlePlayClick(row.questionnaireId)}
              
            >
              <Play
                onClick={(e) => {
                  e.stopPropagation();
                  const qid = row?.questionnaireId;
                  if (!qid) return;
                  dispatch(addQstnrId(qid));
                  setTimeout(() => {
                    navigate(`/landing/qstn-preview?questionnaireId=${qid}`);
                  }, 100);
                }}
              />
            </IconButton>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <div className={styles.tableContainer}>
      <EnhancedTable
        columns={columns}
        data={devices ?? []}
        showCheckbox={false}
        selectedRows={[]}
        onRowSelect={() => {}}
        idField="id"
      />
      {totalCount > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={rowsPerPage}
          totalItems={totalCount}
          onPageChange={handlePageChange}
        />
      )}
      <SortMenu
        anchorEl={anchorEl}
        open={isSortOpen}
        onClose={() => setAnchorEl(null)}
        sortOption={sortOption}
        onSelect={handleSortSelect}
      />

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <div className={styles.deleteConfirmText}>
              {`Are you sure you want to delete ${deleteId}  asset?`}
            </div>
            <div className={styles.modalButtons}>
              <PrimaryButton
                children={"Cancel"}
                onClick={() => setDeleteId(null)}
                className={styles.cancelButton}
              />
              <PrimaryButton children={"Delete"} onClick={confirmDelete} />
            </div>
          </div>
        </div>
      )}

      <button
        className={selectedProject?.scopeDocStatus !== "approved" ? styles.plusAddButtonDisabled : styles.plusAddButton }
        onClick={() => dispatch(setModalOpen(true))}
        disabled={selectedProject?.scopeDocStatus !== "approved"}
        title={selectedProject?.scopeDocStatus !== "approved" ? "You can add devices only when the scope document is approved.":"Add Assets identified during the scoping."}
      >
        + Add Device
      </button>

      {/* Single Send Button */}
      <div className={styles.sendButton}>
        <PrimaryButton
          children="Send"
          onClick={() => setOpenSendModal(true)}
          endIcon={<ArrowRight size={16} />}
        />
      </div>

      {/* Send Options Modal */}
      <Modal open={openSendModal} onClose={() => setOpenSendModal(false)}>
        <div className={styles.sendModalContent}>
          <div className={styles.improvemodal}>
            <div
              className={styles.closeContainer}
              onClick={() => setOpenSendModal(false)}
            >
              <X className={styles.SendClose} />
            </div>
            <div className={styles.SendTo}>Send to</div>
            <div className={styles.SendConfirmText}>
              Choose whether to send the assessment questions to all internal
              assessors or only the newly added ones.
            </div>

            <PrimaryButton
              children={"Newly Added AE Assessors"}
              onClick={() => handleSendModalClick("latest")}
              className={styles.Newlyaeasses}
            />
            <PrimaryButton
              children={"All AE Assessors"}
              onClick={() => handleSendModalClick("all")}
              className={styles.Allaeasses}
            />
          </div>
        </div>
      </Modal>

      {/* Questionnaire Modal */}
      <Modal open={openQstnModal} onClose={() => setOpenQstnModal(false)}>
        <div className={styles.qstnModalContent}>
          <div className={styles.qstnModalHeader}>
            <h3>
              <PlayArrowIcon style={{ color: "#1976d2" }} />
              Questionnaire Flow
            </h3>
          </div>
          <div className={styles.qstnModalBody}>
            {qstnLoading ? (
              <div className={styles.qstnLoadingState}>
                <div className={styles.qstnLoadingSpinner}></div>
                <p>Loading questionnaire...</p>
              </div>
            ) : qstnError ? (
              <div className={styles.qstnErrorState}>
                <p>{qstnError}</p>
              </div>
            ) : qstnList.length > 0 ? (
              <div className={styles.qstnContent}>
                <div className={styles.qstnQuestion}>
                  <p className={styles.qstnQuestionText}>
                    <span className={styles.qstnQuestionNumber}>
                      Q{qstnIndex + 1}:
                    </span>{" "}
                    {qstnList[qstnIndex].text}
                  </p>
                  {/* Render choices if available */}
                  {qstnList[qstnIndex].choices &&
                    qstnList[qstnIndex].choices.length > 0 && (
                      <ul className={styles.qstnChoicesList}>
                        {qstnList[qstnIndex].choices.map(
                          (choice: { value: string }, idx: number) => (
                            <li key={idx} className={styles.qstnChoiceItem}>
                              {choice.value}
                            </li>
                          )
                        )}
                      </ul>
                    )}
                </div>
                <div className={styles.qstnNavigationControls}>
                  <button
                    className={`${styles.qstnNavButton} ${styles.secondary}`}
                    onClick={() => setQstnIndex((i) => Math.max(0, i - 1))}
                    disabled={qstnIndex === 0}
                  >
                    Previous
                  </button>
                  <div className={styles.qstnProgress}>
                    <span>
                      {qstnIndex + 1} of {qstnList.length}
                    </span>
                    <div className={styles.qstnProgressBar}>
                      <div
                        className={styles.qstnProgressFill}
                        style={{
                          width: `${
                            ((qstnIndex + 1) / qstnList.length) * 100
                          }%`,
                        }}
                      ></div>
                    </div>
                  </div>
                  <button
                    className={styles.qstnNavButton}
                    onClick={() =>
                      setQstnIndex((i) => Math.min(qstnList.length - 1, i + 1))
                    }
                    disabled={qstnIndex === qstnList.length - 1}
                  >
                    Next
                  </button>
                </div>
              </div>
            ) : (
              <div className={styles.qstnEmptyState}>
                <p>No questions found in this questionnaire.</p>
              </div>
            )}
          </div>
        </div>
      </Modal>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Device;
