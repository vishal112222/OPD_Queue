import React from "react";
import CloseIcon from "@mui/icons-material/Close";
import styles from "./AddDeviceModel.module.css";
import SelectDropdown from "../../../../../common/ui/SelectDropdown";
import { useDeviceIdentification } from "../useDeviceIdentificationView";
import { device } from "../../../../../redux/projectManagementSlice";

interface AddDeviceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddDeviceModal: React.FC<AddDeviceModalProps> = ({ isOpen, onClose }) => {
  const {
    deviceRefName,
    setDeviceRefName,
    deviceType,
    questionnaire,
    setQuestionnaire,
    primaryAEStakeholder,
    setPrimaryAEStakeholder,
    department,
    setDepartment,
    ipAddress,
    setIpAddress,
    addNewDevice,
    selectedProject,
    deviceOptions,
    deviceCategory,
    handleDeviceCategoryChange

  } = useDeviceIdentification();

  if (!isOpen) return null;

  const handleAddDevice = () => {
    const newDeviceObj: device = {
      deviceRefName,
      deviceType,
      questionnaire,
      department,
      primaryAEStakeholder,
      ipAddress,
    };
  
    // Safely get existing devices from the selected project
    const existingDevices = selectedProject?.device ?? [];
  
    // Add the new device to the existing array
    const updatedDevices = [...existingDevices, newDeviceObj];
  
    addNewDevice({
      __v: selectedProject?.__v ?? 0,
      device: updatedDevices,
    });
  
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
              value={deviceRefName}
              onChange={(e) => setDeviceRefName(e.target.value)}
            />
          </div>
          <div className={styles.inputWrapper}>
            <label>Device Type</label>
            <SelectDropdown
      options={deviceOptions}
      title="Device Category"
      value={deviceCategory}
      onChange={(e) => handleDeviceCategoryChange(e.target.value)}
      className={styles.noBorderDropdown}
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
              onChange={(selectedValue) =>
                setQuestionnaire(selectedValue.target.value)
              }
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
            title="AE Stakeholder"
  isMultiple={true}
  options={
    selectedProject?.AEStakeholders?.map((stakeholder) => ({
      label: stakeholder.name,
      value: stakeholder.id,
    })) ?? []
  }
  value={primaryAEStakeholder.map((s) => s.id)}
  onChange={(e) => {
    console.log("This is the selected Value of the primaryAEStakeholder: ", e.target.value)
    const selectedIds = e.target.value;
    const selectedStakeholders =
      selectedProject?.AEStakeholders?.filter((s) =>
        selectedIds.includes(s.id)
      );
    if (selectedStakeholders) {
      setPrimaryAEStakeholder(selectedStakeholders);
    }
  }}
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
          <button className={styles.addButton} onClick={handleAddDevice}>
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddDeviceModal;
