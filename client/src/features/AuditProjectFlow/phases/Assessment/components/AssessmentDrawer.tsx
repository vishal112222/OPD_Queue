import { useDispatch, useSelector } from "react-redux";
import {
  Drawer,
  Box,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  TextField,
  Select,
  MenuItem,
  Divider,
} from "@mui/material";
import styles from "./AssessmentComponents.module.css";
import { 
  selectDrawerOpen, 
  selectSelectedControl,
  setDrawerOpen 
} from "../../../../../redux/assessmentSlice";

const AssessmentDrawer = () => {
  const dispatch = useDispatch();
  const open = useSelector(selectDrawerOpen);
  const selectedControl = useSelector(selectSelectedControl);

  const handleClose = () => {
    dispatch(setDrawerOpen(false));
  };

  return (
    <Drawer anchor="right" open={open} onClose={handleClose}>
      <Box className={styles.drawerContainer}>
        <Typography variant="h6">Control assessment findings</Typography>
        <Typography variant="subtitle2">
          {selectedControl ? JSON.stringify(selectedControl, null, 2) : "No control selected"}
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

        <Divider className={styles.dashedDivider} />
        <Typography variant="subtitle1" className={styles.sectionTitle}>
          Detailed assessment finding
        </Typography>
        <TextField
          fullWidth
          placeholder="Write detailed reasons here..."
          className={styles.customTextfield}
          multiline
        />

        <Divider className={styles.dashedDivider} />
        <Typography variant="subtitle1" className={styles.sectionTitle}>
          Validation method
        </Typography>
        <Select defaultValue="Customized approach" className={styles.customSelect}>
          <MenuItem value="Yes">Yes</MenuItem>
          <MenuItem value="No">No</MenuItem>
        </Select>
        <TextField
          fullWidth
          placeholder="Customized approach was used when..."
          className={styles.customTextfield}
          multiline
        />

        <Divider className={styles.dashedDivider} />
        <Select defaultValue="Defined approach" className={styles.customSelect}>
          <MenuItem value="Defined approach">Defined approach</MenuItem>
          <MenuItem value="Yes">Yes</MenuItem>
          <MenuItem value="No">No</MenuItem>
        </Select>
        <TextField
          fullWidth
          placeholder="Compensating control was used when..."
          className={styles.customTextfield}
          multiline
        />

        <Divider className={styles.dashedDivider} />
        <Typography variant="subtitle1" className={styles.sectionTitle}>
          Mode of Assessment
        </Typography>
        <RadioGroup row className={styles.radioGroup}>
          {[
            { value: "Remote", label: "Remote" },
            { value: "In Person", label: "In Person" },
            { value: "Hybrid", label: "Hybrid" },
          ].map(({ value, label }) => (
            <FormControlLabel
              key={value}
              value={value}
              control={<Radio className={styles.customRadio} />}
              label={<Typography className={styles.radioLabel}>{label}</Typography>}
              className={styles.radioLabelContainer}
            />
          ))}
        </RadioGroup>

        <TextField
          fullWidth
          placeholder="Compensating control was used when..."
          className={styles.customTextfield}
          multiline
        />
      </Box>
    </Drawer>
  );
};

export default AssessmentDrawer;
