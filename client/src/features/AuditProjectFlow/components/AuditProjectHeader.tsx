import React, { useEffect, useState } from "react";
import usePVHeader from "../hooks/useAuditProjectHeader";
import styles from "../styles/PV360.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import AuditProjectPhases from "./AuditProjectPhases";
import AddNewAEInternalAssesssors from "./AddNewAEInternalAssesssors";
import FeedbackSnackbar from "../../../common/ui/FeedbackSnackbar";
import store, { AppDispatch, RootState } from "../../../redux/store";
import {
  InputAdornment,
  OutlinedInput,
  FormControl,
  Typography,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Box,
} from "@mui/material";
import usePhaseBreadcrumbs from "../hooks/useAuditProjectPhases";
import { useDispatch, useSelector } from "react-redux";
import {
  selectSortBy,
  setSortBy,
} from "../../../redux/assessmentSlice";
import { resetIsGapremediation } from "../../../redux/GapsRemediationSlice";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
const AuditProjectHeader: React.FC = () => {
  const {
    project,
    isDetailsVisible,
    toggleDetails,
    showAEInternalAssesssorsModal,
    closeAEInternalAssesssorsModal,
    snackbar,
    handleSnackbarClose,
    AEListView,
  } = usePVHeader();
  const { isGapremediation } = useSelector(
    (state: RootState) => state.gapsRemediation
  );
  const [showAll, setShowAll] = useState(true);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setShowAll(event.target.checked);
    // Optional: trigger your logic here
  };

  const dispatch = useDispatch<AppDispatch>();
  const sortBy = useSelector(selectSortBy);
  const { phases, selectedPhase, handlePhaseClick } = usePhaseBreadcrumbs();
  const menuOptions = ["Device", "AE Internal Assessors", "Requirement"];

  useEffect(() => {
    return () => {
      dispatch(resetIsGapremediation());
    };
  }, [selectedPhase, dispatch]);

  if (!project) {
    return <div>No project selected</div>;
  }

  return (
    <>
      <div className={styles.container}>
        <div>
          <div className={styles.headingContainer} onClick={toggleDetails}>
            <h1 className={styles.heading}>{project.projectName}</h1>

            {isDetailsVisible ? (
              <KeyboardArrowUpIcon className="w-5 h-5" />
            ) : (
              <KeyboardArrowDownIcon className="w-5 h-5" />
            )}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {selectedPhase ==="complianceReport" && (
            <PrimaryButton children={"Publish"} onClick={() => {}} />)
            }
          <FormControl variant="outlined" sx={{ minWidth: 100 }}>
            <Select
              value={selectedPhase}
              onChange={(e) => handlePhaseClick(e.target.value)}
              labelId="sort-select-label"
              id="sort-select"
              className={styles.customSelect}
              input={
                <OutlinedInput
                  startAdornment={
                    <InputAdornment position="start">Phase:</InputAdornment>
                  }
                />
              }
            >
              {phases.map((data, index) => (
                <MenuItem key={index} value={data.phaseName}>
                  <Typography>{data.title}</Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          {project?.currentAuditStage === "assessment" && (
            <>
              <FormControl variant="outlined" sx={{ minWidth: 100 }}>
                <Select
                  value={sortBy}
                  onChange={(e) => dispatch(setSortBy(e.target.value))}
                  labelId="sort-select-label"
                  id="sort-select"
                  className={styles.customSelect}
                  input={
                    <OutlinedInput
                      startAdornment={
                        <InputAdornment position="start">
                          Sort by:
                        </InputAdornment>
                      }
                    />
                  }
                >
                  {menuOptions.map((option, index) => (
                    <MenuItem key={index} value={option}>
                      <Typography>{option}</Typography>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <PrimaryButton children={"Send Gap Report"} onClick={() => {}} />
            </>
          )}

          <PrimaryButton
            children={"AE Internal Assessors"}
            onClick={AEListView}
            className={styles.button}
          />
          {isGapremediation ? (
            <ArrowRightAltIcon
              sx={{
                bgcolor: "#E4E4E4",
                color: "black",
                borderRadius: "10%",
                cursor: "pointer",
                height: "35px",
                width: "35px",
              }}
              onClick={() => handlePhaseClick("gapandRemediation")}
            />
          ) : null}
        </div>

        {showAEInternalAssesssorsModal && (
          <AddNewAEInternalAssesssors
            open={showAEInternalAssesssorsModal}
            onClose={closeAEInternalAssesssorsModal}
          />
        )}
      </div>
      {store.getState().projectView.isDetailsOpen && <AuditProjectPhases />}

      <FeedbackSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={handleSnackbarClose}
      />

      {isGapremediation ? (
        <Box
          sx={{
            width: "100%",
            display: "grid",
            alignItems: "right",
            justifyContent: "end",
          }}
        >
          <FormControlLabel
            control={
              <Checkbox
                checked={showAll}
                onChange={handleChange}
                sx={{
                  color: "#2E7D32", // green check
                  "&.Mui-checked": {
                    color: "#2E7D32",
                  },
                  "& .MuiSvgIcon-root": { fontSize: 20 },
                }}
              />
            }
            label="Show all gaps"
            sx={{ fontSize: 14 }}
          />
        </Box>
      ) : null}
    </>
  );
};

export default AuditProjectHeader;
