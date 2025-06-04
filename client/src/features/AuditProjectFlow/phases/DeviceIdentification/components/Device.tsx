import { useSelector } from "react-redux";
import styles from "./Device.module.css";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import EnhancedTable from "../../../../../common/ui/EnhancedTable";
import Pagination from "../../../../../common/ui/Pagination";
import { Tooltip, IconButton, Snackbar, Alert } from "@mui/material";
import SelectDropdown from "../../../../../common/ui/SelectDropdown";
import { RootState } from "../../../../../redux/store";
import { useDeviceIdentification } from "../useDeviceIdentificationView";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import { device } from "../../../../../redux/projectManagementSlice";

const Device: React.FC = () => {
  const selectedProject = useSelector(
    (state: RootState) => state.projectView.selectedProject
  );
  const {
    handleCategoryChange,
    handleDeleteClick,
    deleteId,
    setDeleteId,
    confirmDelete,
    currentPage,
    setCurrentPage,
    filteredDevices,
    deviceOptions,
    filteredCategory,
    handleSendClick,
    snackbar,
    setSnackbar,
  } = useDeviceIdentification();

  const pageSize = 4;
  const totalItems = filteredDevices?.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const paginatedDevices = filteredDevices?.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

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
            <IconButton size="small">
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
        data={paginatedDevices ?? []}
        showCheckbox={false}
        selectedRows={[]}
        onRowSelect={() => {}}
        idField="id"
      />

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          totalItems={totalItems ?? 0}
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

      <PrimaryButton
        children="Send"
        onClick={() => {
          handleSendClick()
        }}
        className={styles.addDeviceButton}
      />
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
