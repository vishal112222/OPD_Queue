import { useEffect, useState } from "react";
import {  useSelector } from "react-redux";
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
import {
  selectAssessmentId,
  selectControlFinding,
  selectSelectedControl,
} from "../../../../../redux/assessmentSlice";
import useAssessmentDrawer from "../useAssessmentDrawer";
import { CustomizedEnumType, ModeEnumType, RocControlFindingDTO } from "../../../../../api/rocData";
import { RootState } from "../../../../../redux/store";
import style from "./AssessmentComponents.module.css";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { CustomRadioGroup } from "../../../../../common/component/CustomRadioGroup";

const AssessmentDrawer = () => {
  const selectedControl = useSelector(selectSelectedControl);
  const findingData = useSelector(selectControlFinding);
  const assessmentId = useSelector(selectAssessmentId);
   const selectedProject = useSelector(  
      (state: RootState) => state.projectView.selectedProject
    );
  const { expanded, handleChange, submitControlFinding,  } = useAssessmentDrawer();

  const options = [
    { label: "In\nPlace", value: "In Place", color: "green" },
    { label: "Not in\nPlace", value: "Not in Place", color: "red" },
    { label: "Not\nTested", value: "Not Tested", color: "orange" },
    { label: "Not\nApplicable", value: "Not Applicable", color: "black" },
  ];

  const modeOfAssessmentOptions = [
    { label: "Remote", value: "Remote", color: "red" },
    { label: "In\nPlace", value: "In Place", color: "green" },
    { label: "Hybrid", value: "hybrid", color: "orange" }
  ];

  const radioButtonOptions = [
    { label: "Yes", value: "yes", color: "green" },
    { label: "No", value: "no", color: "red" },
  ]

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
    <div className={style.rightDrawer}>
      <Box className={styles.drawerContainer}>


      <Box display="flex" justifyContent="space-between" alignItems="center">
      {/* Left: Text + tooltip inline */}
      <Typography sx={{ color: "black", fontSize: "12px", display: "flex", alignItems: "center", gap: 0.5, m: 0 }}>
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
      <PrimaryButton onClick={handleSubmit}>
        Save
      </PrimaryButton>
    </Box>



        <CustomRadioGroup
          options={options}
          value={controlFinding}
          onChange={(val) => setControlFinding(val)}
        />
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
              <CustomRadioGroup
                options={radioButtonOptions}
                value={validationCustomized}
                onChange={(val) => setValidationCustomized(val)}
              />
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
              <CustomRadioGroup
                options={radioButtonOptions}
                value={validationDefined}
                onChange={(val) => setValidationDefined(val)}
              />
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
              sx={{ mt: 2 }}
              value={compensationText}
              onChange={(e) => setCompensationText(e.target.value)}
            />
          </AccordionDetails>
        </Accordion>
      </Box>
    </div>

  );
};

export default AssessmentDrawer;
