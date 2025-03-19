import React from "react";
import { useDispatch } from "react-redux";
import CloseIcon from "@mui/icons-material/Close";
import { addDevice } from "../../../../../redux/createDeviceSlice";
import styles from "./AddDeviceModel.module.css";
import SelectDropdown from "../../../../../common/ui/SelectDropdown";
import { useDeviceIdentification } from "../useDeviceIdentificationView";

interface AddDeviceModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const AddDeviceModal: React.FC<AddDeviceModalProps> = ({ isOpen, onClose }) => {
    const dispatch = useDispatch();
    const {
        referenceName,
        setReferenceName,
        category,
        setCategory,
        questionnaire,
        setQuestionnaire,
        primaryStakeholder,
        setPrimaryStakeholder,
        department,
        setDepartment,
        ipAddress,
        setIpAddress
    } = useDeviceIdentification();

    if (!isOpen) return null;

    const handleAddDevice = () => {
        dispatch(
            addDevice({
                id: Math.random().toString(36).substr(2, 9),
                referenceName,
                category,
                questionnaire,
                department,
                primaryStakeholder,
                ipAddress,
                datePublished: new Date().toLocaleDateString(),
            })
        );
        setReferenceName(""),
            setCategory(""),
            setQuestionnaire(""),
            setDepartment(""),
            setPrimaryStakeholder(""),
            setIpAddress("")
        onClose();
    };

    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
                <button className={styles.closeButton} onClick={onClose}>
                    <CloseIcon />
                </button>
                <h2>Add New Device</h2>

                <div className={styles.formGroup}>
                    <div className={styles.inputWrapper}>
                        <label>Device Reference Name</label>
                        <input
                            type="text"
                            value={referenceName}
                            onChange={(e) => setReferenceName(e.target.value)}
                        />
                    </div>
                    <div className={styles.inputWrapper}>
                        <label>Device Type</label>
                        <SelectDropdown
                            options={["Firewall", "Router", "Database"]}
                            title="Device Type"
                            value={category}
                            onChange={(selectedValue) => setCategory(selectedValue.target.value)}
                            sx={{ borderRadius: "8px" }}
                        />
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <div className={styles.inputWrapper}>
                        <label>Questionnaire Name</label>
                        <SelectDropdown
                            options={["Firewall Questionnaire", "Router Questionnaire"]}
                            title="Questionnaire"
                            value={questionnaire}
                            onChange={(selectedValue) => setQuestionnaire(selectedValue.target.value)}
                            sx={{ borderRadius: "8px" }}
                        />
                    </div>
                    <div className={styles.inputWrapper}>
                        <label>Department</label>
                        <input
                            type="text"
                            value={department}
                            onChange={(e) => setDepartment(e.target.value)}
                            className={styles.underlineInput}
                        />
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <div className={styles.inputWrapper}>
                        <label>Primary AE Stakeholder</label>
                        <SelectDropdown
                            options={["Jane Smith", "John Doe"]}
                            title="Stakeholder"
                            value={primaryStakeholder}
                            onChange={(selectedValue) => setPrimaryStakeholder(selectedValue.target.value)}
                        // sx={{ borderRadius: "" }}
                        />
                    </div>
                    <div className={styles.inputWrapper}>
                        <label>IP Address</label>
                        <input
                            type="text"
                            value={ipAddress}
                            onChange={(e) => setIpAddress(e.target.value)}
                            className={styles.underlineInput}
                        />
                    </div>
                </div>

                <div style={{ display: "flex", justifyContent: "flex-start" }}>
                    <button className={styles.addButton} onClick={handleAddDevice}>Add</button>
                </div>
            </div>
        </div>
    );
};

export default AddDeviceModal;
