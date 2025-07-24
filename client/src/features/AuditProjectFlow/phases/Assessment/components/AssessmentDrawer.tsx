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
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import styles from "./AssessmentComponents.module.css";
import useAssessmentDrawer from "../useAssessmentDrawer";
import style from "./AssessmentComponents.module.css";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { CustomRadioGroup } from "../../../../../common/component/CustomRadioGroup";
import EvidenceSelect from "./EvidenceSelect"; // Updated  EvidenceSelect
import { useEffect, useState } from "react";
import axios from "axios";
import { Evidence } from "../../../../../redux/assessmentSlice";
import { getAllAssestEvidences } from "../../../../../api/project";

const AssessmentDrawer = () => {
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
    deviceRefKey,
    evideceRef,
    setEvideceRef,
  } = useAssessmentDrawer();

  const [evideceNo, setEvideceNo] = useState<Evidence[]>([]);

useEffect(() => {
  if (selectedControl?.title) {
    getAllAssestEvidences(
      axios,
      selectedControl.title,
      deviceRefKey.split("_")[1]
    ).then((allEvidences) => {
      if (Array.isArray(allEvidences) && allEvidences.length > 0) {
        setEvideceNo(allEvidences);
        console.log("getAllAssetEvidences", allEvidences);
      } else {
        console.log("No evidences found for", selectedControl.title);
      }
    });
  }
}, [deviceRefKey, selectedControl]);


  return (
    <div className={style.rightDrawer}>
      <Box className={styles.drawerContainer}>
        <Box className={styles.drawerHeader}>
          {/* Left: Text + tooltip inline */}
          <Typography variant="body2">
            <span>
              Control assessment findings
              <Tooltip title="These are findings observed during control assessments.">
                <IconButton size="small" sx={{ p: 0.4 }}>
                  <InfoOutlinedIcon fontSize="inherit" />
                </IconButton>
              </Tooltip>
            </span>
          </Typography>

          {/* Right: Save button */}
          <button onClick={submitControlFinding} className={styles.SaveButton}>
            Save
          </button>
        </Box>

        <CustomRadioGroup
          options={options}
          value={controlFinding}
          onChange={(val) => setControlFinding(val)}
        />
        <Divider className={styles.dashedDivider} sx={{ my: 2 }} />

        {/* Panel 1: Detailed Finding */}
        <Accordion
          expanded={expanded === "panel1"}
          onChange={handleChange("panel1")}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="body1">1. Detailed finding</Typography>
          </AccordionSummary>
          <AccordionDetails>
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
          expanded={expanded === "panel2"}
          onChange={handleChange("panel2")}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="body1">2. Validation method</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box className={styles.checkboxContainer}>
              <input
                type="checkbox"
                checked={validationCustomized === "yes" || false}
                onChange={() => {
                  setValidationCustomized(
                    validationCustomized === "yes" ? "no" : "yes"
                  );
                }}
              />
              <span>Customized Approach</span>
            </Box>
            <Box className={styles.checkboxContainer}>
              <input
                type="checkbox"
                checked={validationCompensating === "yes" || false}
                onChange={() => {
                  setvalidationCompensating(
                    validationCompensating === "yes" ? "no" : "yes"
                  );
                }}
              />{" "}
              <span>Compensating Control</span>
            </Box>
          </AccordionDetails>
        </Accordion>

        <Divider className={styles.dashedDivider} />

        {/* Panel 3: Mode of Assessment */}
        <Accordion
          expanded={expanded === "panel3"}
          onChange={handleChange("panel3")}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="body1">3. Mode of Assessment</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <CustomRadioGroup
              options={modeOfAssessmentOptions}
              value={assessmentMode}
              onChange={(val) => setAssessmentMode(val)}
            />
            <TextField
              fullWidth
              placeholder="Compensating control was used when..."
              className={styles.customTextfield}
              multiline
              sx={{ mt: 2, fontSize: "14px" }}
              value={compensationText}
              onChange={(e) => setCompensationText(e.target.value)}
            />
          </AccordionDetails>
        </Accordion>

        <Divider className={styles.dashedDivider} />

        {/* Panel 4: Evidences Referred - Updated with new  EvidenceSelect */}
        <Accordion
          expanded={expanded === "panel4"}
          onChange={handleChange("panel4")}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="body1">4. Evidences Referred</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <EvidenceSelect
              placeholder="Select Evidences"
              isMultiple={true}
              options={evideceNo?.map((row) => ({
                label: row.name, // display
                value: row.name, // selection returns only name
              }))}
              value={evideceRef.map((item) => item.name)} // must be string[]
              onChange={(e) => {
                const selectedNames = e.target.value; // array of names
                console.log("Selected evidence names:", selectedNames);
                // Filter the original evidence objects based on selected names
                const selectedObjects = evideceNo.filter((row) =>
                  selectedNames.includes(row.name)
                );
                setEvideceRef(selectedObjects);
              }}
            />
          </AccordionDetails>
        </Accordion>
      </Box>
    </div>
  );
};

export default AssessmentDrawer;
