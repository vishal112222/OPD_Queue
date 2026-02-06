import {
  Box,
  Typography,
  TextField,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Tooltip,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import styles from "./AssessmentComponents.module.css";
import useAssessmentDrawer from "../useAssessmentDrawer";
import style from "./AssessmentComponents.module.css";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { CustomRadioGroup } from "../../../../../common/component/CustomRadioGroup";
import EvidenceSelect from "./EvidenceSelect"; // Updated  EvidenceSelect
import { useEffect, useState } from "react";
import { Evidence } from "../../../../../redux/assessmentSlice";
import { getAllControlEvidences } from "../../../../../api/project";
import useAxios from "../../../../../api/useAxios";
import { RootState, useAppSelector } from "../../../../../redux/store";
import { SidebarItem } from "../useAssessmentView";

const AssessmentDrawer = ({ data = [] as SidebarItem[] }) => {
  const {
    expanded,
    handleChange,
    submitControlFinding,
    controlFinding,
    setControlFinding,
    detailedFinding,
    setDetailedFinding,
    validationCustomized,
    setValidationCustomized,
    validationCompensating,
    setvalidationCompensating,
    assessmentMode,
    setAssessmentMode,
    compensationText,
    setCompensationText,
    options,
    modeOfAssessmentOptions,
    selectedControl,
    evideceRef,
    setEvideceRef,
    hasChanges,
  } = useAssessmentDrawer();

  const selectedProject = useAppSelector((state: RootState) => state.projectView.selectedProject);
  // Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "warning" | "info",
  });

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleSave = async () => {
    const result = await submitControlFinding();
    if (result) {
      setSnackbar({
        open: true,
        message: result.message,
        severity: result.success ? "success" : "error",
      });
    }
  };

  const [evidenceNo, setEvidenceNo] = useState<Evidence[]>([]);
  const axios = useAxios();

useEffect(() => {
  if (selectedControl?.title) {
    getAllControlEvidences(
      axios,
      selectedProject?._id || "",
      selectedControl.title
    ).then((allEvidences) => {
      if (Array.isArray(allEvidences) && allEvidences.length > 0) {
        
        setEvidenceNo(allEvidences);
      } else {
        console.log("No evidences found for", selectedControl.title);
        setEvidenceNo([]);
      }
    });
  } else {
    // Clear evidences when no control is selected
    setEvidenceNo([]);
  }
}, [selectedControl, axios]);

  // Show message when no control is selected
  if (!selectedControl?.title) {
    return (
      <div className={style.rightDrawer}>
        <Box className={styles.drawerContainer}>
          <Box className={styles.drawerHeader}>
            <Typography variant="body2">
              <span>
                Control assessment findings
                <Tooltip title="These are findings observed during control assessments.">
                  <IconButton size="small" className={styles.findingInfoIcon}>
                    <InfoOutlinedIcon fontSize="inherit" />
                  </IconButton>
                </Tooltip>
              </span>
            </Typography>
          </Box>
          <Box
            className={styles.noControlSelectedBoxa}
          >
            <Typography variant="body1">
              Please select a control to view or edit assessment findings
            </Typography>
          </Box>
        </Box>
      </div>
    );
  }

   if (!Array.isArray(data) || data.length === 0) {
      return (
        <div className={style.noDeviceDataBox}>
          'No assessment data available'
        </div>
      );
    }

  return (
    <div className={style.rightDrawer}>
      {/* <Box className={styles.drawerContainer}> */}
      <Box
        className={styles.drawerContainer}
      >
        <Box className={styles.drawerHeader}>
          <Box className={styles.titleBox}>
            <Typography className={styles.titleText}>
              Control Assessment <br /> Findings
              <Tooltip title="These are findings observed during control assessments.">
                <IconButton className={styles.infoIcon}>
                  <InfoOutlinedIcon />
                </IconButton>
              </Tooltip>
          </Typography>
         </Box>
          <button
            onClick={handleSave}
            className={styles.SaveButton}
            disabled={!hasChanges}
          >
            Save
          </button>
        </Box>

        <div className={styles.horizontalRadioGroup}>
        <CustomRadioGroup
          options={options}
          value={controlFinding}
          onChange={(val) => setControlFinding(val)}
        />
        </div>
        <Divider className={styles.dashedDivider} />

        {/* Panel 1: Detailed Finding */}
        <Accordion
          className={styles.accordianstyle}
          expanded={expanded === "panel1"}
          onChange={handleChange("panel1")}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <div className={style.detailedFinding}>1. Detailed finding</div>
          </AccordionSummary>
          <AccordionDetails className={styles.detailedfF}>
            <TextField
              fullWidth
              placeholder="Write detailed reasons here..."
              className={styles.customTextfield}
              multiline
              value={detailedFinding}
              onChange={(e) => setDetailedFinding(e.target.value)}
            />
          </AccordionDetails>
        </Accordion>

        <Divider className={styles.dashedDivider} />

        {/* Panel 2: Validation Method */}
        <Accordion
          className={styles.accordianstyle}
          expanded={expanded === "panel2"}
          onChange={handleChange("panel2")}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <div className={style.detailedFinding}>2. Validation method</div>
          </AccordionSummary>
          <AccordionDetails className={styles.detailedfF22}>
            <Box className={styles.checkboxContainer}>
              <input
                type="checkbox"
                className={styles.customCheckbox}
                checked={validationCustomized === "yes"}
                onChange={() => {
                  setValidationCustomized(
                    validationCustomized === "yes" ? "no" : "yes"
                  );
                }}
              />
              <span className={styles.testcheckbox}>
                Customized Approach ({validationCustomized})
              </span>
            </Box>
            <Box className={styles.checkboxContainer}>
              <input
                type="checkbox"
                className={styles.customCheckbox}
                checked={validationCompensating === "yes"}
                onChange={() => {
                  setvalidationCompensating(
                    validationCompensating === "yes" ? "no" : "yes"
                  );
                }}
              />
              <span className={styles.testcheckbox}>Compensating Control ({validationCompensating})</span>
            </Box>
          </AccordionDetails>
        </Accordion>

        <Divider className={styles.dashedDivider} />

        {/* Panel 3: Mode of Assessment */}
        <Accordion
          className={styles.accordianstyle}
          expanded={expanded === "panel3"}
          onChange={handleChange("panel3")}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <div className={style.detailedFinding}>3. Mode of Assessment</div>
          </AccordionSummary>
          <AccordionDetails>
            <div className={styles.modofassescheckbox}>
            <CustomRadioGroup
              options={modeOfAssessmentOptions}
              value={assessmentMode}
              onChange={(val) => setAssessmentMode(val)}
            />
            </div>
            <TextField
              fullWidth
              placeholder="Compensating control was used when..."
              className={styles.customTextfield2}
              multiline
              value={compensationText}
              onChange={(e) => setCompensationText(e.target.value)}
            />
          </AccordionDetails>
        </Accordion>

        <Divider className={styles.dashedDivider} />

        {/* Panel 4: Evidences Referred - Updated with new  EvidenceSelect */}
        <Accordion
          className={styles.accordianstyle}
          expanded={expanded === "panel4"}
          onChange={handleChange("panel4")}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <div className={style.detailedFinding}>4. Evidences Referred</div>
          </AccordionSummary>
          <AccordionDetails>
            <EvidenceSelect
            className={styles.customTextfield3}
              placeholder="Select Evidences"
              isMultiple={true}
              options={evidenceNo?.map((row) => ({
                label: row.name,
                value: row.name,
              }))}
              value={evideceRef.map((item) => item.name)}
              onChange={(e) => {
                const selectedNames = e.target.value;
                const selectedObjects = evidenceNo.filter((row) =>
                  selectedNames.includes(row.name)
                );
                setEvideceRef(selectedObjects);
              }}
            />
          </AccordionDetails>
        </Accordion>
      </Box>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          className={styles.snackbarAlert}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default AssessmentDrawer;
