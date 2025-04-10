import { useSelector } from "react-redux";
import styles from "./Device.module.css";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import EnhancedTable from "../../../../../common/ui/EnhancedTable";
import Pagination from "../../../../../common/ui/Pagination";
import { Tooltip, IconButton } from "@mui/material";
import SelectDropdown from "../../../../../common/ui/SelectDropdown";
import { RootState } from "../../../../../redux/store";
import { useDeviceIdentification } from "../useDeviceIdentificationView";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import { device } from "../../../../../redux/projectManagementSlice";
import { User } from "../../../../../redux/userManagementSlice";

const Device: React.FC = () => {
    const selectedProject = useSelector((state: RootState) => state.projectView.selectedProject);
    console.log("This is the selectedProject", selectedProject);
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
        deviceCategory,

    } = useDeviceIdentification();

    console.log("These are the filtered devices", filteredDevices)
    const pageSize = 4;
    const totalItems = filteredDevices?.length;
    const totalPages = Math.ceil(totalItems ?? 0 / pageSize);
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
      options={deviceOptions}
      title="Device Category"
      value={deviceCategory}
      onChange={(e) => handleCategoryChange(e.target.value)}
      className={styles.noBorderDropdown}
    />
                </div>
            ),
        },
        { key: "deviceRefName", header: "Device Reference Name" },
        {
            key: "primaryAEStakeholder",
            header: "Client Stakeholder Name",
            render: (stakeholders: User[] = []) => (
                <div className={styles.stakeholders}>
                    {stakeholders.length ? (
                        stakeholders.map((stakeholder, i) => {
                            const initials = stakeholder.name
                                .split(" ")
                                .map((word) => word[0])
                                .join("")
                                .toUpperCase();

                            return (
                                <span key={i} className={styles.stakeholder}>
                                    {initials}
                                </span>
                            );
                        })
                    ) : (
                        <span className={styles.stakeholder}>N/A</span>
                    )}
                    <PersonAddIcon className={styles.plusIcon} />
                </div>
            ),
        },
        { key: "updateDtTime", header: "Date Published", render:()=>(
            <>
            <p>{selectedProject?.updateDtTime.split("T")[0]}</p>
            </>
        ) },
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
                        <IconButton size="small" onClick={() => handleDeleteClick(row.deviceRefName ?? "")}>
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
                            <PrimaryButton children={"Cancel"} onClick={() => setDeleteId(null)} className={styles.cancelButton} />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Device;
