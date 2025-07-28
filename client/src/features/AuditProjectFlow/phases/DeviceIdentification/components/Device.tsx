import styles from "./Device.module.css";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import EnhancedTable from "../../../../../common/ui/EnhancedTable";
import Pagination from "../../../../../common/ui/Pagination";
import { Tooltip, IconButton, Snackbar, Alert } from "@mui/material";
import SelectDropdown from "../../../../../common/ui/SelectDropdown";
import { useDeviceIdentification } from "../useDeviceIdentificationView";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import { device } from "../../../../../redux/projectManagementSlice";
import Modal from "@mui/material/Modal";

const Device: React.FC = () => {
  const {
    handleCategoryChange,
    handleDeleteClick,
    deleteId,
    setDeleteId,
    confirmDelete,
    currentPage,
    setCurrentPage,
    devices,
    totalPages,
    totalCount,
    deviceOptions,
    filteredCategory,
    handleSendClick,
    snackbar,
    setSnackbar,
    handlePlayClick,
    openQstnModal,
    setOpenQstnModal,
    qstnList,
    qstnLoading,
    qstnError,
    qstnIndex,
    setQstnIndex,
    selectedProject,
  } = useDeviceIdentification();

  const columns = [
    {
      key: "deviceType",
      header: (
        <div className={styles.inlineDropdown}>
          <SelectDropdown
            options={[{ label: "All", value: "All" }, ...deviceOptions]}
            title="Device Category"
            value={filteredCategory}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className={styles.noBorderDropdown}
          />
        </div>
      ),
    },
    { key: "deviceRefName", header: "Device Reference Name" },
    {
      key: "primaryAEStakeholderId",
      header: "Client Stakeholder Name",
      render: (stakeholders: string | null | undefined = "N/A") => {
        const getInitials = (name: string) => {
          const parts = name.trim().split(" ");
          console.log("parts", parts);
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
            <PersonAddIcon className={styles.plusIcon} />
          </div>
        );
      },
    },
    {
      key: "updateDtTime",
      header: "Date Published",
      render: () => (
        <>
          <p>{selectedProject?.updateDtTime.split("T")[0]}</p>
        </>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (_: number, row: device) => (
        <>
          <Tooltip title="Play">
            <IconButton
              size="small"
              onClick={() => handlePlayClick(row.questionnaireId)}
            >
              <PlayArrowIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton
              size="small"
              onClick={() => handleDeleteClick(row.deviceRefName ?? "")}
            >
              <DeleteIcon />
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

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={4}
          totalItems={totalCount ?? 0}
          onPageChange={setCurrentPage}
        />
      )}

      {deleteId && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h2>Confirm Deletion</h2>
            <p>Are you sure you want to delete this device?</p>
            <div className={styles.modalButtons}>
              <PrimaryButton children={"Delete"} onClick={confirmDelete} />
              <PrimaryButton
                children={"Cancel"}
                onClick={() => setDeleteId(null)}
                className={styles.cancelButton}
              />
            </div>
          </div>
        </div>
      )}
      <div className={styles.sendButton}>

      <PrimaryButton
        children="Send"
        onClick={() => {
          handleSendClick();
        }}
        className={styles.addDeviceButton}
        />
        </div>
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
    </div>
  );
};

export default Device;
