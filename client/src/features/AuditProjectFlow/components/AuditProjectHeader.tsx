import React, { useEffect } from "react";
import usePVHeader from "../hooks/useAuditProjectHeader";
import styles from "../styles/PV360.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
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
} from "@mui/material";
import usePhaseBreadcrumbs from "../hooks/useAuditProjectPhases";
import { useDispatch, useSelector } from "react-redux";
import { selectSortBy, setSortBy } from "../../../redux/assessmentSlice";
import { resetIsGapremediation } from "../../../redux/GapsRemediationSlice";
import { ArrowRight, FileText } from "lucide-react";
import { Users } from "lucide-react";
import { selectViewMode } from "../../../redux/salesScopingSlice";

const AuditProjectHeader: React.FC = () => {
  const {
    showIcons,
    handleBack,
    project,
    isDetailsVisible,
    toggleDetails,
    showAEInternalAssesssorsModal,
    closeAEInternalAssesssorsModal,
    snackbar,
    handleSnackbarClose,
    AEListView,
    AssessmentEvidencetracker,
    navigate,
    handlePublish,
    openAEInternalAssesssorsModal,,
  } = usePVHeader();
  const { isGapremediation } = useSelector(
    (state: RootState) => state.gapsRemediation
  );

  const dispatch = useDispatch<AppDispatch>();
  const sortBy = useSelector(selectSortBy);
  const viewMode = useSelector(selectViewMode);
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
          <div className={styles.headingContainr}>
            {!showIcons && (
              <KeyboardArrowLeftIcon className="w-6 h-7" onClick={handleBack} />
            )}
            <div className={styles.headingContainer} onClick={toggleDetails}>
              <h1 className={styles.heading}>{project.projectName}</h1>
              {viewMode === "VIEW" && showIcons && (
                <div>
                  <p className={styles.details}>
                    <span>
                      Project Start Date: {project?.createDtTime!.split("T")[0]}
                    </span>
                    <span>|</span>
                    <span>AE POC: {project?.clientInfo?.pocName}</span>
                    <span>|</span>
                    <span>PMO: </span>
                  </p>
                </div>
              )}

              {isDetailsVisible ? (
                <KeyboardArrowUpIcon className="w-5 h-5" />
              ) : (
                <KeyboardArrowDownIcon className="w-5 h-5" />
              )}
            </div>
          </div>
        </div>
        {viewMode === "VIEW" && showIcons ? (
          <div
          className={styles.topRightRow}
          >
            {viewMode === "VIEW" && selectedPhase === "complianceReport" && (
              <PrimaryButton children={"Publish"} onClick={handlePublish} />
            )}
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
            {selectedPhase === "assessment" && (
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
                <FileText
                  onClick={AssessmentEvidencetracker}
                  className={styles.aeButton}
                />
              </>
            )}

            {/* Ae internal assessor button */}
            <Users onClick={AEListView} className={styles.aeButton} />
            <ArrowRight className={styles.headerArrowIcon} />
          </div>
        ) : (
          viewMode === "VIEW" && (
            <div
             className={styles.topRightRow}
            >
              {/* Phase Dropdown ONLY */}
              <FormControl variant="outlined" sx={{ minWidth: 100 }}>
                <Select
                  value={selectedPhase}
                  onChange={(e) => handlePhaseClick(e.target.value)}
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

              {/* Your Custom Text */}
              <PrimaryButton
                children={"+ Add AE Internal Assessors"}
                onClick={openAEInternalAssesssorsModal}
              />
            </div>
          )
        )}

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
        <nav className={styles.breadcrumb}>
          <span
            className={styles.crumb}
            onClick={() => navigate("/landing/ProjectView")}
          >
            Gap overview
          </span>
          <span className={styles.separator}>/</span>
          <span
            className={styles.crumb}
            onClick={() => navigate("/landing/gap-remediation")}
          >
            Identified gaps
          </span>
          <span className={styles.separator}>/</span>
          <span className={`${styles.crumb} ${styles.activeCrumb}`}>
            Gap remediation
          </span>
        </nav>
      ) : null}
    </>
  );
};

export default AuditProjectHeader;
