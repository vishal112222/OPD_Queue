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
  selectDrawerOpen,
  selectSelectedControl,
  setDrawerOpen,
} from "../../../../../redux/assessmentSlice";
import useAssessment from "../useAssessmentView";

const AssessmentDrawer = () => {
  const dispatch = useDispatch();
  const open = useSelector(selectDrawerOpen);
  const selectedControl = useSelector(selectSelectedControl);
  const { expanded, handleChange } = useAssessment();
 

  const handleClose = () => {
    dispatch(setDrawerOpen(false));
  };

  return (
    <Drawer anchor="right" open={open} onClose={handleClose}>
      <Box className={styles.drawerContainer}>
        <Typography variant="h2" sx={{ color: "black" }}>
          Control assessment findings
        </Typography>
        <Typography variant="subtitle2">
          {selectedControl
            ? JSON.stringify(selectedControl, null, 2)
            : "No control selected"}
        </Typography>

        <RadioGroup row className={styles.radioGroup}>
          {[
            { value: "not-in-place", label: "In Place" },
            { value: "not-tested", label: "Not in Place" },
            { value: "met", label: "Not Tested" },
            { value: "not-applicable", label: "Not Applicable" },
          ].map(({ value, label }) => (
            <Box key={value} className={styles.radioContainer}>
              <Radio value={value} className={styles.customRadio} />
              <Typography className={styles.radioLabel}>{label}</Typography>
            </Box>
          ))}
        </RadioGroup>
        <Divider className={styles.dashedDivider} sx={{ my: 2 }} />

        <Accordion
          expanded={expanded === "panel1"}
          onChange={handleChange("panel1")}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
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
            />
          </AccordionDetails>
        </Accordion>

        <Divider className={styles.dashedDivider} />

        <Accordion
          expanded={expanded === "panel2"}
          onChange={handleChange("panel2")}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel2-content"
            id="panel2-header"
          >
            <Typography variant="subtitle1" className={styles.sectionTitle}>
              2. Validation method
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <Typography variant="body2" sx={{ mr: 2 }}>
                Customised
              </Typography>
              <RadioGroup
                row
                className={styles.radioGroup}
                sx={{ flexDirection: "row" }}
              >
                {[
                  { value: "Yes", label: "Yes" },
                  { value: "No", label: "No" },
                ].map(({ value, label }) => (
                  <Box
                    key={value}
                    sx={{ display: "flex", alignItems: "center" }}
                  >
                    <Radio value={value} className={styles.customRadio} />
                    <Typography className={styles.radioLabel}>
                      {label}
                    </Typography>
                  </Box>
                ))}
              </RadioGroup>
            </Box>
            <TextField
              fullWidth
              placeholder="Customized approach was used when..."
              className={styles.customTextfield}
              multiline
            />
            <Divider className={styles.dashedDivider} sx={{ my: 2 }} />
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <Typography variant="body2" sx={{ mr: 2 }}>
              Defined
              </Typography>
              <RadioGroup
                row
                className={styles.radioGroup}
                sx={{ flexDirection: "row" }}
              >
                {[
                  { value: "Yes", label: "Yes" },
                  { value: "No", label: "No" },
                ].map(({ value, label }) => (
                  <Box
                    key={value}
                    sx={{ display: "flex", alignItems: "center" }}
                  >
                    <Radio value={value} className={styles.customRadio} />
                    <Typography className={styles.radioLabel}>
                      {label}
                    </Typography>
                  </Box>
                ))}
              </RadioGroup>
            </Box>
            <TextField
              fullWidth
              placeholder="Compensating control was used when..."
              className={styles.customTextfield}
              multiline
            />
          </AccordionDetails>
        </Accordion>

        <Divider className={styles.dashedDivider} />

        <Accordion
          expanded={expanded === "panel3"}
          onChange={handleChange("panel3")}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel3-content"
            id="panel3-header"
          >
            <Typography variant="subtitle1" className={styles.sectionTitle}>
              3. Mode of Assessment
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <RadioGroup row className={styles.radioGroup}>
              {[
                { value: "Remote", label: "Remote" },
                { value: "In Person", label: "In Person" },
                { value: "Hybrid", label: "Hybrid" },
              ].map(({ value, label }) => (
                <Box key={value} className={styles.radioContainer}>
                  <Radio value={value} className={styles.customRadio} />
                  <Typography className={styles.radioLabel}>{label}</Typography>
                </Box>
              ))}
            </RadioGroup>
            <TextField
              fullWidth
              placeholder="Compensating control was used when..."
              className={styles.customTextfield}
              multiline
              sx={{ mt: 2 }}
            />
          </AccordionDetails>
        </Accordion>
      </Box>
    </Drawer>
  );
};

export default AssessmentDrawer;
