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

interface DeviceType {
    id: string;
    referenceName: string;
    category: string;
    stakeholders?: string[];
    datePublished: string;
    primaryStakeholder: string;
}

const Device: React.FC = () => {
    const categoryFilter = useSelector((state: RootState) => state.device.filteredCategory);
    const searchTerm = useSelector((state: RootState) => state.deviceIdentification.searchTerm);
    const devices = useSelector((state: RootState) => state.device.devices);
    const {
        handleCategoryChange,
        handleDeleteClick,
        deleteId,
        setDeleteId,
        confirmDelete,
        currentPage,
        setCurrentPage
    } = useDeviceIdentification();

    const filteredDevices = devices.filter((device) => {
        const matchesCategory = categoryFilter ? device.category === categoryFilter : true;
        const matchesSearch = searchTerm
            ? device.referenceName.toLowerCase().includes(searchTerm.toLowerCase())
            : true;
        return matchesCategory && matchesSearch;
    });

    const pageSize = 4;
    const totalItems = filteredDevices.length;
    const totalPages = Math.ceil(totalItems / pageSize);
    const paginatedDevices = filteredDevices.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize
    );

    const columns = [
        {
            key: "category",
            header: (
                <div className={styles.inlineDropdown}>
                    <SelectDropdown
                        options={["Firewall", "Router", "Database"]}
                        title="Devices"
                        value={categoryFilter}
                        onChange={(e) => handleCategoryChange(e.target.value)}
                        className={styles.noBorderDropdown}
                    />
                </div>
            ),
        },
        { key: "referenceName", header: "Device Reference Name" },
        {
            key: "stakeholders",
            header: "Client Stakeholder Name",
            render: (stakeholders: string[] = []) => (
                <div className={styles.stakeholders}>
                    {stakeholders.length ? (
                        stakeholders.map((stakeholder, i) => {
                            const initials = stakeholder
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
        { key: "datePublished", header: "Date Published" },
        {
            key: "actions",
            header: "Actions",
            render: (_: any, row: DeviceType) => (
                <>
                    <Tooltip title="Play">
                        <IconButton size="small">
                            <PlayArrowIcon />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                        <IconButton size="small" onClick={() => handleDeleteClick(row.id)}>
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
                data={paginatedDevices}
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
                    totalItems={totalItems}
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
