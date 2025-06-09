import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Drawer,
  Box,
  Typography,
  RadioGroup,
  Radio,
  TextField,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import styles from "./AssessmentComponents.module.css";
import {
  selectAssessmentId,
  selectControlFinding,
  selectDrawerOpen,
  selectSelectedControl,
  setDrawerOpen,
} from "../../../../../redux/assessmentSlice";
import useAssessment from "../useAssessmentView";
import { CustomizedEnumType, ModeEnumType, RocControlFindingDTO } from "../../../../../api/rocData";
import { RootState } from "../../../../../redux/store";

const AssessmentDrawer = () => {
  const dispatch = useDispatch();
  const open = useSelector(selectDrawerOpen);
  const selectedControl = useSelector(selectSelectedControl);
  const findingData = useSelector(selectControlFinding);
  const assessmentId = useSelector(selectAssessmentId);
   const selectedProject = useSelector(  
      (state: RootState) => state.projectView.selectedProject
    );
  const { expanded, handleChange, submitControlFinding,  } = useAssessment();

  const [controlFinding, setControlFinding] = useState("");
  const [detailedFinding, setDetailedFinding] = useState("");
  const [validationCustomized, setValidationCustomized] = useState("");
  const [customisedApproach, setCustomisedApproach] = useState("");
  const [validationDefined, setValidationDefined] = useState("");
  const [defineApproach, setDefineApproach] = useState("");
  const [assessmentMode, setAssessmentMode] = useState("");
  const [compensationText, setCompensationText] = useState("");

  useEffect(() => {
    if (findingData) {
      setControlFinding(findingData.controlAssessmentFinding || "");
      setDetailedFinding(findingData.detailed_finding || "");
      setValidationCustomized(findingData.validationMethod?.customized || "");
      setCustomisedApproach(findingData.validationMethod?.customised_approach || "");
      setValidationDefined(findingData.validationMethod?.define || "");
      setDefineApproach(findingData.validationMethod?.define_approach || "");
      setAssessmentMode(findingData.modeOfAssessment?.mode || "");
      setCompensationText(findingData.modeOfAssessment?.compensation || "");
    }
  }, [findingData]);

  const handleClose = () => {
    dispatch(setDrawerOpen(false));
    setControlFinding("");
    setDetailedFinding("");
    setValidationCustomized("");
    setCustomisedApproach("");
    setValidationDefined("");
    setDefineApproach("");
    setAssessmentMode("");
    setCompensationText("");
  };

  const handleSubmit = () => {
    const data: RocControlFindingDTO = {
      projectId: selectedProject?._id || "",
      assessmentId: assessmentId,
      controlNo: selectedControl?.title || "",
      controlAssessmentFinding: controlFinding as 'In Place' | 'Not in Place' | 'Not Tested' | 'Not Applicable',
      detailed_finding: detailedFinding,
      validationMethod: {
        name: "Validation Name",
        customized: validationCustomized as CustomizedEnumType,
        customised_approach: customisedApproach,
        define: validationDefined as CustomizedEnumType,
        define_approach: defineApproach,
      },
      modeOfAssessment: {
        mode: assessmentMode as ModeEnumType,
        compensation: compensationText,
      },
    };
  
    submitControlFinding(data);
  };
  

  
  return (
    <Drawer anchor="right" open={open} onClose={handleClose}>
      <Box className={styles.drawerContainer}>
        <Typography variant="h2" sx={{ color: "black" }}>
          Control assessment findings
        </Typography>
        <Typography variant="subtitle2">
          {selectedControl ? JSON.stringify(selectedControl, null, 2) : "No control selected"}
        </Typography>

        <RadioGroup
          row
          className={styles.radioGroup}
          value={controlFinding}
          onChange={(e) => setControlFinding(e.target.value)}
        >
          {["In Place", "Not in Place", "Not Tested", "Not Applicable"].map((value) => (
            <Box key={value} className={styles.radioContainer}>
              <Radio value={value} className={styles.customRadio} />
              <Typography className={styles.radioLabel}>{value}</Typography>
            </Box>
          ))}
        </RadioGroup>

        <Divider className={styles.dashedDivider} sx={{ my: 2 }} />

        {/* Panel 1: Detailed Finding */}
        <Accordion expanded={expanded === "panel1"} onChange={handleChange("panel1")}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle1" className={styles.sectionTitle}>
              1. Detailed finding
            </Typography>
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
        <Accordion expanded={expanded === "panel2"} onChange={handleChange("panel2")}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle1" className={styles.sectionTitle}>
              2. Validation method
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box sx={{ display: "flex", alignItems: "center", flexDirection: "row" }}>
              <Typography variant="body2" sx={{ mr: 2 }}>
                Customised
              </Typography>
              <RadioGroup
                row
                className={styles.radioGroup}
                value={validationCustomized}
                onChange={(e) => setValidationCustomized(e.target.value)}
              >
                {["yes", "no"].map((val) => (
                  <Box key={val} sx={{ display: "flex", alignItems: "center" }}>
                    <Radio value={val} className={styles.customRadio} />
                    <Typography className={styles.radioLabel}>{val.toUpperCase()}</Typography>
                  </Box>
                ))}
              </RadioGroup>
            </Box>
            <TextField
              fullWidth
              placeholder="Customized approach was used when..."
              className={styles.customTextfield}
              multiline
              value={customisedApproach}
              onChange={(e) => setCustomisedApproach(e.target.value)}
            />

            <Divider className={styles.dashedDivider} sx={{ my: 2 }} />

            <Box sx={{ display: "flex", alignItems: "center", flexDirection: "row" }}>
              <Typography variant="body2" sx={{ mr: 2 }}>
                Defined
              </Typography>
              <RadioGroup
                row
                className={styles.radioGroup}
                value={validationDefined}
                onChange={(e) => setValidationDefined(e.target.value)}
              >
                {["yes", "no"].map((val) => (
                  <Box key={val} sx={{ display: "flex", alignItems: "center" }}>
                    <Radio value={val} className={styles.customRadio} />
                    <Typography className={styles.radioLabel}>{val.toUpperCase()}</Typography>
                  </Box>
                ))}
              </RadioGroup>
            </Box>
            <TextField
              fullWidth
              placeholder="Standard approach followed when..."
              className={styles.customTextfield}
              multiline
              value={defineApproach}
              onChange={(e) => setDefineApproach(e.target.value)}
            />
          </AccordionDetails>
        </Accordion>

        <Divider className={styles.dashedDivider} />

        {/* Panel 3: Mode of Assessment */}
        <Accordion expanded={expanded === "panel3"} onChange={handleChange("panel3")}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle1" className={styles.sectionTitle}>
              3. Mode of Assessment
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <RadioGroup
              row
              className={styles.radioGroup}
              value={assessmentMode}
              onChange={(e) => setAssessmentMode(e.target.value)}
            >
              {["Remote", "In Person", "Hybrid"].map((val) => (
                <Box key={val} className={styles.radioContainer}>
                  <Radio value={val} className={styles.customRadio} />
                  <Typography className={styles.radioLabel}>{val}</Typography>
                </Box>
              ))}
            </RadioGroup>
            <TextField
              fullWidth
              placeholder="Compensating control was used when..."
              className={styles.customTextfield}
              multiline
              sx={{ mt: 2 }}
              value={compensationText}
              onChange={(e) => setCompensationText(e.target.value)}
            />
          </AccordionDetails>
        </Accordion>
      </Box>
      <button onClick={handleSubmit}>Submit</button>
    </Drawer>
  );
};

export default AssessmentDrawer;
