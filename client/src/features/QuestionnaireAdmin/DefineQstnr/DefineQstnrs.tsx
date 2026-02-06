import {
  Dialog,
  DialogContent,
  Typography,
  IconButton,
  Snackbar,
  Card,
} from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import CloseIcon from "@mui/icons-material/Close";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import styles from "../DefineQstnr/DefineQstnr.module.css";
import { useDefineQstnrModal } from "./useDefineQstnrModal";
import { useEffect, useRef, useState } from "react";
import { useQstnrAdmin } from "../QstnrAdmin/useQstnrAdmin";
import useAxios from "../../../api/useAxios";
import { getLookup } from "../../../api/lookup";
import { useDispatch } from "react-redux";
import {
  setQstnrPhase,
  setSelectedQstnrName,
} from "../../../redux/defineQstnrSlice";
import { AppDispatch } from "../../../redux/store";
import CommonTextField from "../../../common/ui/CommonTextField";

type DefineQstrProps = {
  open: boolean;
  handleClose: () => void;
  mode?: "create" | "edit";
  questionnaireId?: string | null;
  variant?: "modal" | "inline";
};

const DefineQstr = ({
  open,
  handleClose,
  mode = "create",
  questionnaireId,
  variant = "modal",
}: DefineQstrProps) => {
  const {
    title,
    description,
    setName,
    setDescription,
    filters,
    updateFilter,
    onCreate,
    onUpdate,
  } = useDefineQstnrModal();

  const {
    questionnaireTypeOptions,
    setQuestionnaireTypeOptions,
    industryOptions,
    setIndustryOptions,
    industrySizeOptions,
    setIndustrySizeOptions,
    complianceOptions,
    setComplianceOptions,
    deviceOptions,
    setDeviceOptions,
  } = useQstnrAdmin();

  const dispatch: AppDispatch = useDispatch();
  const axiosInstance = useAxios();

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const isEditMode = mode === "edit";
  const isInline = variant === "inline";
  const wasOpen = useRef(false);

  /** ----------------------------
   * ✅ FORM VALIDATION (single source of truth)
   ----------------------------- */
  const isFormValid =
    title.trim() &&
    filters.phase &&
    filters.industryType &&
    filters.industrySize &&
    filters.complianceType &&
    (filters.phase !== "Assessment" || filters.deviceType);

  /** ----------------------------
   * Reset form on open (create mode)
   ----------------------------- */
  useEffect(() => {
    if (!isEditMode && open && !wasOpen.current) {
      setName("");
      setDescription("");
      updateFilter("phase", "");
      updateFilter("industryType", "");
      updateFilter("industrySize", "");
      updateFilter("complianceType", "");
      updateFilter("deviceType", "");
    }
    wasOpen.current = open;
  }, [open, isEditMode, setName, setDescription, updateFilter]);

  /** ----------------------------
   * Submit handler with validation
   ----------------------------- */
  const handleSubmit = async () => {
    if (!isFormValid) {
      setSnackbarMessage("Please fill in all required fields.");
      setSnackbarOpen(true);
      return;
    }

    if (isEditMode) {
      try {
        await onUpdate(
          questionnaireId ?? "",
          setSnackbarMessage,
          setSnackbarOpen,
        );
        handleClose();
      } catch {
        setSnackbarMessage("Failed to update questionnaire.");
        setSnackbarOpen(true);
      }
      return;
    }

    try {
      await onCreate(setSnackbarMessage, setSnackbarOpen);
      dispatch(setQstnrPhase(filters.phase));
      dispatch(setSelectedQstnrName(title));
    } catch {
      setSnackbarMessage("Failed to create questionnaire.");
      setSnackbarOpen(true);
    }
  };

  /** ----------------------------
   * Lookup data fetch
   ----------------------------- */
  useEffect(() => {
    async function fetchData() {
      try {
        const categories = [
          "QuestionnaireType",
          "Industry",
          "Size ",
          "ComplianceType",
          "DeviceType",
        ];

        const responses = await Promise.all(
          categories.map((category) => getLookup(category, axiosInstance)),
        );

        setQuestionnaireTypeOptions(responses[0]);
        setIndustryOptions(responses[1]);
        setIndustrySizeOptions(responses[2]);
        setComplianceOptions(responses[3]);
        setDeviceOptions(responses[4]);
      } catch (error) {
        console.error("Error fetching lookup data:", error);
      }
    }

    fetchData();
  }, [
    axiosInstance,
    setQuestionnaireTypeOptions,
    setIndustryOptions,
    setIndustrySizeOptions,
    setComplianceOptions,
    setDeviceOptions,
  ]);

  /** ----------------------------
   * Enter key submit (only if valid)
   ----------------------------- */
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" && isFormValid) {
      handleSubmit();
    }
  };

  /** ----------------------------
   * Form Fields
   ----------------------------- */
  const formFields = (
    <>
      <Typography variant="subtitle1" gutterBottom>
        1. Questionnaire Name <span style={{ color: "red" }}>*</span>
      </Typography>
      <CommonTextField
        value={title}
        onChange={(e) => setName(e.target.value)}
        placeholder="Write Name Here..."
        required
      />

      <Typography sx={{ marginTop: 2, mb: 2 }}>
        2. Select categories from each <span style={{ color: "red" }}>*</span>
      </Typography>

      <div className={styles.categoryGrid}>
        <SelectDropdown
          title="Phase"
          value={filters.phase}
          onChange={(e) => updateFilter("phase", e.target.value)}
          options={questionnaireTypeOptions}
          required
        />
        <SelectDropdown
          title="Industry Type"
          value={filters.industryType}
          onChange={(e) => updateFilter("industryType", e.target.value)}
          options={industryOptions}
          required
        />
        <SelectDropdown
          title="Industry Size"
          value={filters.industrySize}
          onChange={(e) => updateFilter("industrySize", e.target.value)}
          options={industrySizeOptions}
          required
        />
        <SelectDropdown
          title="Compliance"
          value={filters.complianceType}
          onChange={(e) => updateFilter("complianceType", e.target.value)}
          options={complianceOptions}
          required
        />
        {filters.phase === "Assessment" && (
          <SelectDropdown
            title="Device Type"
            value={filters.deviceType}
            onChange={(e) => updateFilter("deviceType", e.target.value)}
            options={deviceOptions}
            required
          />
        )}
      </div>

      <Typography variant="subtitle1" gutterBottom sx={{ marginTop: 2 }}>
        3. What is the Questionnaire about?
      </Typography>
      <CommonTextField
        placeholder="Write Description Here..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        multiline
        rows={4}
      />

      <PrimaryButton
        className={styles.modalCreateQstnrbutton}
        type="submit"
        onClick={handleSubmit}
        disabled={!isFormValid}
      >
        {isEditMode ? "Save" : "Create"}
      </PrimaryButton>
    </>
  );

  const snackbar = (
    <Snackbar
      key={snackbarMessage}
      open={snackbarOpen}
      autoHideDuration={5000}
      onClose={() => setSnackbarOpen(false)}
      message={snackbarMessage}
    />
  );

  if (isInline) {
    return (
      <div className={styles.inlineWrapper}>
        <Card
          className={styles.inlineCard}
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          <div className={styles.inlineHeader}>
            <IconButton aria-label="close" onClick={handleClose}>
              <CloseIcon />
            </IconButton>
          </div>
          {formFields}
        </Card>
        {snackbar}
      </div>
    );
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="md"
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: "20px",
        },
      }}
    >
      <IconButton
        aria-label="close"
        onClick={handleClose}
        sx={{ position: "absolute", right: 8, top: 8 }}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent dividers sx={{ padding: 5 }} onKeyDown={handleKeyDown}>
        {formFields}
      </DialogContent>
      <div>{snackbar}</div>
    </Dialog>
  );
};

export default DefineQstr;
