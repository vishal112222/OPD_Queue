import React, { useEffect, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import styles from "./AddDeviceModel.module.css";
import SelectDropdown from "../../../../../common/ui/SelectDropdown";
import { useDeviceIdentification } from "../useDeviceIdentificationView";
import { device } from "../../../../../redux/projectManagementSlice";
import { getAEProjects } from "../../../../../api/project";
import useAxios from "../../../../../api/useAxios";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import { Plus } from "lucide-react";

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
    questionnaires,
    setQuestionnaire,
    primaryAEStakeholder,
    setPrimaryAEStakeholder,
    primaryAEStakeholderName,
    setPrimaryAEStakeholderName,
    department,
    setDepartment,
    // ipAddress,
    // setIpAddress,
    addNewDevice,
    selectedProject,
    deviceOptions,
    setdeviceType,
    questionnaireDropdownOptions,
  } = useDeviceIdentification();

  const [error, setError] = useState("");
  const [missingFields, setMissingFields] = useState<string[]>([]);
  const [AEInternal, setAEInternal] = useState<{ name: string; email: string }[]>(
    []
  );
 
  const axiosInstance = useAxios();

  useEffect(() => {
    const fetchAE = async () => {
      const response = await getAEProjects(
        axiosInstance,
        selectedProject?._id || ""
      );
      setAEInternal(response);
    };
    fetchAE();
  }, [axiosInstance, selectedProject?._id]);

  useEffect(() => {
    if (isOpen) {
      setDeviceRefName("");
      setdeviceType("");
      setQuestionnaire(undefined);
      setDepartment("");
      setPrimaryAEStakeholder([]);
      // setIpAddress("");
      setError("");
    }
  }, [
    isOpen,
    setDepartment,
    setDeviceRefName,
    setPrimaryAEStakeholder,
    setQuestionnaire,
    setdeviceType,
  ]);

  if (!isOpen) return null;

  const handleAddDevice = async () => {
    const missing: string[] = [];

    if (!deviceRefName) missing.push("deviceRefName");
    if (!deviceType) missing.push("deviceType");
    if (!questionnaire?.id) missing.push("questionnaireId");
    if (!primaryAEStakeholder[0]) missing.push("primaryAEStakeholderId");
    // if (!ipAddress) missing.push("ipAddress");

    if (missing.length > 0) {
      setError("*Please fill in all required fields before submitting.");
      setMissingFields(missing);
      return;
    }

    const newDeviceObj: device = {
      deviceRefName,
      deviceType,
      questionnaireId: questionnaire?.id,
      questionnaireTitle: questionnaire?.title,
      questionnaireSent: "",
      department,
      primaryAEStakeholderId: primaryAEStakeholder[0],
      assessorName: primaryAEStakeholderName[0],
      questionsCompleted: 0,
      currentQuestionTracker: "",
    };

    const result = await addNewDevice(newDeviceObj);

    if (!result.success) {
      const backendMessage =
        result.errorMessage || "Failed to add device. Please try again.";

      // Always show backend error under the Asset reference Name field
      setError(backendMessage);
      setMissingFields(["deviceRefName"]);
      return;
    }

    setError("");
    setMissingFields([]);
    onClose();
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <div>
          <button
            className={styles.closeButton}
            onClick={() => {
              onClose();
              setError("");
              setMissingFields([]);
            }}
          >
            <CloseIcon />
          </button>
        </div>
        <div className={styles.headingADD}>Add New Asset</div>
        {error && <p className={styles.errorText}>{error}</p>}{" "}
        {/* Error Message */}
        <div className={styles.formGroup}>
          <div className={styles.inputWrapper}>
            <label>Asset reference Name</label>
            <input
              type="text"
              value={deviceRefName}
              onChange={(e) => setDeviceRefName(e.target.value)}
              className={`${styles.input} ${
                missingFields.includes("deviceRefName")
                  ? styles.errorBorder
                  : ""
              }`}
            />
          </div>
          <div className={styles.inputWrapper}>
            <label>Asset type</label>
            <SelectDropdown
              options={deviceOptions}
              value={deviceType}
              onChange={(e) => {
                setdeviceType(e.target.value);
              }}
              className={`${styles.noBorderDropdown} ${
                missingFields.includes("deviceType") ? styles.errorBorder : ""
              }`}
              placeholder="Select an option"
            />
          </div>
        </div>
        <div className={styles.formGroup}>
          <div className={styles.inputWrapper}>
            <label>Questionnaire Name</label>
            <SelectDropdown
              options={questionnaireDropdownOptions}
              value={questionnaire?.id || ""}
              onChange={(e) => {
                const selectedId = e.target.value;
                const selectedQ = questionnaires.find(
                  (q) => q.id === selectedId
                );
                if (selectedQ) setQuestionnaire(selectedQ);
              }}
              placeholder="Select an option"
              className={`${styles.noBorderDropdown} ${
                missingFields.includes("questionnaireId")
                  ? styles.errorBorder
                  : ""
              }`}
            />
          </div>
          <div className={styles.inputWrapper}>
            <label>Primary AE stakeholder</label>
            <SelectDropdown
              isMultiple={true}
              placeholder="Select an option"
               className={`${styles.noBorderDropdown} ${
                missingFields.includes("questionnaireId")
                  ? styles.errorBorder
                  : ""
              }`}
              options={
                AEInternal?.map(
                  (stakeholder: { name: string; email: string }) => ({
                    label: stakeholder.name,
                    value: stakeholder.email,
                  })
                ) ?? []
              }
              value={primaryAEStakeholder.map((p) => p)}
              onChange={(e) => {
                const selectedValues: string[] = e.target.value;

                // Set stakeholder emails
                setPrimaryAEStakeholder((prev) =>
                  Array.from(new Set([...prev, ...selectedValues]))
                );

                // Set stakeholder names
                const selectedNames = AEInternal.filter((item) =>
                  selectedValues.includes(item.email)
                ).map((item) => item.name);

                setPrimaryAEStakeholderName((prev) =>
                  Array.from(new Set([...prev, ...selectedNames]))
                );
              }}
            />
          </div>
        </div>
        
        <p className={styles.infoText}><i>*All the fields are mandatory to be filled before submitting.</i></p>
        <PrimaryButton
          startIcon={<Plus size={18} />}
          children="Add"
          onClick={handleAddDevice}
        />
      </div>
    </div>
  );
};

export default AddDeviceModal;
