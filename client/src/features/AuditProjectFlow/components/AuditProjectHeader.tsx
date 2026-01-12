import React, { useEffect } from "react";
import usePVHeader, { DropdownItem } from "../hooks/useAuditProjectHeader";
import usePhaseBreadcrumbs from "../hooks/useAuditProjectPhases";
import styles from "../styles/PV360.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import {
  KeyboardArrowUp as ArrowUp,
  KeyboardArrowDown as ArrowDown,
  KeyboardArrowLeft as ArrowLeft,
} from "@mui/icons-material";
import { ArrowRight, FileText, Download, Users } from "lucide-react";
import AuditProjectPhases from "./AuditProjectPhases";
import FeedbackSnackbar from "../../../common/ui/FeedbackSnackbar";
import { useSelector, useDispatch } from "react-redux";
import store, { RootState, AppDispatch } from "../../../redux/store";
import { selectSortBy, setSortBy } from "../../../redux/assessmentSlice";
import { selectViewMode } from "../../../redux/salesScopingSlice";
import {
  InputAdornment,
  OutlinedInput,
  FormControl,
  Typography,
  Select,
  MenuItem,
  Tooltip,
} from "@mui/material";

const AuditProjectHeader: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  const {
    showIcons,
    handleBack,
    project,
    isDetailsVisible,
    toggleDetails,
    snackbar,
    handleSnackbarClose,
    AEListView,
    AssessmentEvidencetracker,
    navigate,
    handleDownloadROC,
    handleResetGapRemediation,
    sortOptions,
    handlePublishROC,
    percentage,
    handleNextPhase,
  } = usePVHeader();

  const sortBy = useSelector(selectSortBy);
  const viewMode = useSelector(selectViewMode);
  const { phases, selectedPhase, handlePhaseClick } = usePhaseBreadcrumbs();
  const { isGapremediation } = useSelector((s: RootState) => s.gapsRemediation);

  useEffect(() => {
    return () => {
      handleResetGapRemediation();
    };
  }, [selectedPhase, handleResetGapRemediation]);

  if (!project) return <div>No project selected</div>;

  // Convert phases to DropdownItem format
  const phaseItems: DropdownItem[] = phases.map((p) => ({
    label: p.title,
    value: p.phaseName,
  }));

  // Dropdown renderer function
  const renderDropdown = ({
    value,
    onChange,
    label,
    items,
  }: {
    value: string;
    onChange: (value: string) => void;
    label: string;
    items: DropdownItem[];
  }) => (
    <FormControl variant="outlined" className={styles.formControlWidth}>
      <Select
        value={value}
        onChange={(e) => onChange(e.target.value as string)}
        className={styles.customSelect}
        input={
          <OutlinedInput
            startAdornment={
              <InputAdornment position="start">{label}:</InputAdornment>
            }
          />
        }
      >
        {items.map((item, i) => (
          <MenuItem key={i} value={item.value}>
            <Typography>{item.label}</Typography>
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );

  // Determine if arrow should be enabled (100% completion)
  const isAssessmentComplete = parseFloat(percentage.replace('%', '')) === 100;

  return (
    <>
      <div className={styles.container}>
        {/* LEFT SECTION */}
        <div className={styles.headingContainr}>
          <div className={styles.headingContainer} onClick={toggleDetails}>
            {!showIcons && <ArrowLeft onClick={handleBack} />}
            <h1 className={styles.heading}>{project.projectName}</h1>

            <p className={styles.details}>
              <span>
                Project Start Date: {project.createDtTime?.split("T")[0]}
              </span>
              <span>|</span>
              <span>AE POC: {project.clientInfo?.pocName}</span>
              <span>|</span>
              <span>PMO:</span>
              {selectedPhase === "assessment" && (
                <>
                  <span>|</span>
                  <span>Completion: {percentage}</span>
                </>
              )}
            </p>

            {selectedPhase !== "complianceReport" &&
              selectedPhase !== "assessment" &&
              selectedPhase !== "GapManagementComponent" &&
              (isDetailsVisible ? <ArrowUp /> : <ArrowDown />)}
          </div>
        </div>

        {/* RIGHT SECTION */}
        {viewMode === "VIEW" ? (
          <div className={styles.topRightRow}>
            {/* Phase Dropdown (except complianceReport) */}
            {selectedPhase !== "complianceReport" &&
              selectedPhase !== "assessment" &&
              renderDropdown({
                value: selectedPhase,
                onChange: handlePhaseClick,
                label: "Phase",
                items: phaseItems,
              })}

            {/* Assessment-only filters */}
            {selectedPhase !== "complianceReport" && (
              <>
                {selectedPhase === "assessment" && (
                  <Tooltip
                    title={
                      selectedPhase === "assessment"
                        ? "Evidence tracker"
                        : "Gap tracker"
                    }
                  >
                    <FileText
                      onClick={AssessmentEvidencetracker}
                      className={styles.aeButton}
                    />
                  </Tooltip>
                )}
              </>
            )}

            {/* AE icon */}
            <Tooltip title="View Stakeholders">
              <Users onClick={AEListView} className={styles.aeButton} />
            </Tooltip>
            
            {/* Publish or Arrow */}
            {selectedPhase === "complianceReport" ? (
              <PrimaryButton
                children="Publish"
                onClick={() => handlePublishROC(project?._id)}
              />
            ) : (
              <Tooltip 
                title={
                  selectedPhase === "assessment" 
                    ? isAssessmentComplete 
                      ? "Proceed to next phase" 
                      : `Complete all questions (${percentage}) to proceed`
                    : "Next phase"
                }
              >
                <span>
                  <ArrowRight 
                    className={styles.headerArrowIcon} 
                    onClick={selectedPhase === "assessment" ? handleNextPhase : () => console.log("Next phase")}
                    style={{
                      cursor: selectedPhase === "assessment" && !isAssessmentComplete ? "not-allowed" : "pointer",
                      opacity: selectedPhase === "assessment" && !isAssessmentComplete ? 0.5 : 1
                    }}
                  />
                </span>
              </Tooltip>
            )}
          </div>
        ) : (
          /* EDIT MODE */
          <div className={styles.topRightRow}>
            {renderDropdown({
              value: selectedPhase,
              onChange: handlePhaseClick,
              label: "Phase",
              items: phaseItems,
            })}
          </div>
        )}
      </div>

      {/* PHASE DETAILS */}
      {viewMode === "VIEW" &&
        selectedPhase !== "complianceReport" &&
        store.getState().projectView.isDetailsOpen && <AuditProjectPhases />}

      {/* COMPLIANCE REPORT HEADER */}
      {viewMode === "VIEW" && selectedPhase === "complianceReport" && (
        <div className={styles.topRow}>
          <div className={styles.CRdropdown}>
            {renderDropdown({
              value: selectedPhase,
              onChange: handlePhaseClick,
              label: "Phase",
              items: phaseItems,
            })}
          </div>

          <div className={styles.downloadContainer}>
            <Download
              onClick={handleDownloadROC}
              className={styles.downloadButton}
            />
          </div>
        </div>
      )}
      <div className={styles.dropdownitemassessement}>
        {selectedPhase === "assessment" &&
          renderDropdown({
            value: selectedPhase,
            onChange: handlePhaseClick,
            label: "Phase",
            items: phaseItems,
          })}

        {/* Assessment-only filters */}
        {selectedPhase === "assessment" &&
          renderDropdown({
            value: sortBy,
            onChange: (v: string) => dispatch(setSortBy(v)),
            label: "Sort by",
            items: sortOptions,
          })}
      </div>
      
      {/* SNACKBAR */}
      <FeedbackSnackbar {...snackbar} onClose={handleSnackbarClose} />

      {/* GAP BREADCRUMB */}
      {isGapremediation && (
        <nav className={styles.breadcrumb}>
          <span onClick={() => navigate("/landing/ProjectView")}>
            Gap overview
          </span>
          <span>/</span>
          <span onClick={() => navigate("/landing/gap-remediation")}>
            Identified gaps
          </span>
          <span>/</span>
          <span className={styles.activeCrumb}>Gap remediation</span>
        </nav>
      )}
    </>
  );
};

export default AuditProjectHeader;