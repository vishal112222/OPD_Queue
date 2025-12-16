import {
  AlertTriangle,
  CheckCircle,
  Clock,
  Database,
  Folder,
  User,
} from "lucide-react";
// import SelectDropdown from "../../common/ui/SelectDropdown";
import AuditTimeline from "./components/AuditTimeline";
import Stakeholders from "./components/Stakeholders";
import styles from "./dashboard.module.css";
import useDashboard from "./useDashboard";
import CDEDocuments from "./components/CDEDocuments";
import InScopeAssets from "./components/InScopeAssets";
import GapSubmissionTable from "./components/GapSubmissionTable";
import ScopingQuestionOverview from "./components/ScopingQuestionOverview";
import AEAssessorsStatus from "./components/AEAssessorStatus";
import ROCStatusCard from "./components/ROCStatusCard";
import { Avatar } from "@mui/material";

const DashboardAEPoC = () => {
  const {
    project,
    submittedCount,
    totalAssessments,
    // complianceType,
    // handleComplianceChange,
    totalGaps,
    completedGaps,
    activeProjects,
    sqSubmitted,
    sqPending,
    devices,
    gaps,
    rocProgress,
    assessorsData,
    handleDownload,
    gapPhaseEnded,
    gapPhaseStarted,
  } = useDashboard();

  const currentPhase: string = project?.currentAuditStage || "asessment";
  if (!project) return <div>Loading...</div>;
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
           <Avatar className={styles.avatar}>
              <img
                src="https://via.placeholder.com/40x40/4CAF50/FFFFFF?text=HD"
                alt="HDFC"
                className={styles.avatarImage}
              />
            </Avatar>
            <div className={styles.headerTitle}>{project.projectName}</div>
          </div>

          {/* <div className={styles.headerRight}>
            <SelectDropdown
              title="This Month"
              options={[
           
              ]}
              value={complianceType}
              onChange={handleComplianceChange}
            />
          </div> */}
        </div>

        {/* Main Grid */}
        <div className={styles.mainGrid}>
          {/* Project Status */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>Active Projects</h3>
              <div className={styles.iconWrapper1}>
                <Folder className={styles.folderIcon} />
              </div>
            </div>

            <div className={styles.cardContent}>
              <p className={styles.statusText}>{activeProjects}</p>

            </div>
          </div>

          {currentPhase === "assessment" || currentPhase === "gapAndRemediation" ? (
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>AE Assessors</h3>

                <div className={styles.iconWrapper1}>
                  <User className={styles.folderIcon} />
                </div>
              </div>

              <div className={styles.cardContent}>
                <div className={styles.statusText}>
                  {project.aeInternalAssessors?.length || 0}
                </div>
                <div className={styles.cardStatus}>All Assigned</div>
              </div>
            </div>
          ) : (
            // ---------------- CARD A (your original) ----------------
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>In Scope Asset Reference</h3>
                <div className={styles.iconWrapper1}>
                  <Database className={styles.folderIcon} />
                </div>
              </div>

              <div className={styles.cardContent}>
                <div className={styles.progressSubtext}>{devices.length}</div>
              </div>
            </div>
          )}

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>
                {currentPhase === "gapAndRemediation" || currentPhase === "complianceReport"
                  ? "Gap status overview"
                  : currentPhase === "assessment"
                  ? "Assessment status overview"
                  : "Scoping Questionnaire"}
              </h3>
              {(currentPhase === "assessment" || currentPhase === "gapAndRemediation") && (
                <div className={styles.iconWrapper2}>
                  <AlertTriangle className={styles.alerticon} />
                </div>
              )}
            </div>

            {currentPhase === "gapAndRemediation" ? (
              <div className={styles.assessmentContent}>
                <div className={styles.assessmentRow}>
                  <span className={styles.assessmentLabel}>Total Gaps</span>
                  <span className={styles.assessmentValue}>{totalGaps}</span>
                </div>
                <div className={styles.assessmentRow}>
                  <div className={styles.assessmentIconLabel}>
                    <CheckCircle
                      className={`${styles.assessmentIcon} ${styles.assessmentIconGreen}`}
                    />
                    <span className={styles.assessmentTextGreen}>Resolved</span>
                  </div>
                  <span className={styles.assessmentValueGreen}>
                    {completedGaps}
                  </span>
                </div>
                <div className={styles.assessmentRow}>
                  <div className={styles.assessmentIconLabel}>
                    <Clock
                      className={`${styles.assessmentIcon} ${styles.assessmentIconYellow}`}
                    />
                    <span className={styles.assessmentTextYellow}>Pending</span>
                  </div>
                  <span className={styles.assessmentValueYellow}>
                    {totalGaps - completedGaps}
                  </span>
                </div>
              </div>
            ) : currentPhase === "scoping" ? (
              <div className={styles.assessmentContent}>
                <div className={styles.assessmentRow}>
                  <div className={styles.assessmentIconLabel}>
                    <CheckCircle
                      className={`${styles.assessmentIcon} ${styles.assessmentIconGreen}`}
                    />
                    <span className={styles.assessmentTextGreen}>
                      Completed
                    </span>
                  </div>
                  <span className={styles.assessmentValueGreen}>
                    {sqSubmitted}
                  </span>
                </div>
                <div className={styles.assessmentRow}>
                  <div className={styles.assessmentIconLabel}>
                    <Clock
                      className={`${styles.assessmentIcon} ${styles.assessmentIconYellow}`}
                    />
                    <span className={styles.assessmentTextYellow}>Pending</span>
                  </div>
                  <span className={styles.assessmentValueYellow}>
                    {sqPending}
                  </span>
                </div>
              </div>
            ) : currentPhase === "assessment" ? (
              <div className={styles.assessmentContent}>
                <div className={styles.assessmentRow}>
                  <span className={styles.assessmentLabel}>
                    Total Assessments
                  </span>
                  <span className={styles.assessmentValue}>
                    {totalAssessments}
                  </span>
                </div>
                <div className={styles.assessmentRow}>
                  <div className={styles.assessmentIconLabel}>
                    <CheckCircle
                      className={`${styles.assessmentIcon} ${styles.assessmentIconGreen}`}
                    />
                    <span className={styles.assessmentTextGreen}>
                      Submitted
                    </span>
                  </div>
                  <span className={styles.assessmentValueGreen}>
                    {submittedCount}
                  </span>
                </div>
                <div className={styles.assessmentRow}>
                  <div className={styles.assessmentIconLabel}>
                    <Clock
                      className={`${styles.assessmentIcon} ${styles.assessmentIconYellow}`}
                    />
                    <span className={styles.assessmentTextYellow}>Pending</span>
                  </div>
                  <span className={styles.assessmentValueYellow}>
                    {totalAssessments - submittedCount}
                  </span>
                </div>
              </div>
            ) : currentPhase === "complianceReport" ? (
              // ---------------- ROC BLOCK (NEW) ----------------
              <div className={styles.assessmentContent}>
                <div className={styles.assessmentRow}></div>
                <div className={styles.assessmentRow}>
                  <div className={styles.assessmentIconLabel}>
                    <CheckCircle
                      className={`${styles.assessmentIcon} ${styles.assessmentIconGreen}`}
                    />
                    <span className={styles.assessmentTextGreen}>
                      Total Gaps
                    </span>
                  </div>
                  <span className={styles.assessmentValueGreen}>
                    {totalGaps}
                  </span>
                </div>
                <div className={styles.assessmentRow}>
                  <div className={styles.assessmentIconLabel}>
                    <CheckCircle
                      className={`${styles.assessmentIcon} ${styles.assessmentIconGreen}`}
                    />
                    <span className={styles.assessmentTextGreen}>Resolved</span>
                  </div>
                  <span className={styles.assessmentValueGreen}>
                    {completedGaps}
                  </span>
                </div>
              </div>
            ) : (
              <div className={styles.assessmentContent}>
                <span className={styles.statusBadgeText}>
                  Current Phase: {project.currentAuditStage}
                </span>
                <div className={styles.assessmentRow}>
                  <div className={styles.statusBadge}>
                    <span className={styles.statusBadgeText}>In Progress</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Components */}
        <div>
          <AuditTimeline />
        </div>

        {project.currentAuditStage === "complianceReport" && (
          <div>
            <ROCStatusCard
              status={rocProgress === 100 ? "completed" : "in_progress"}
              startDate={gapPhaseStarted || ""}
              completedDate={gapPhaseEnded || ""}
              onDownload={handleDownload}
            />
          </div>
        )}

        <div>
          {(project.currentAuditStage === "assessment" ||
            project.currentAuditStage === "gapAndRemediation") && (
            <AEAssessorsStatus assessors={assessorsData} />
          )}
        </div>

        {project.currentAuditStage === "scoping" && (
          <div>
            <ScopingQuestionOverview />
          </div>
        )}
        {(project.currentAuditStage === "gapAndRemediation" ||
          project.currentAuditStage === "complianceReport") && (
          <GapSubmissionTable
            gaps={gaps}
            currentAuditStage={currentPhase}
            rocProgress={rocProgress}
          />
        )}
        {project.currentAuditStage === "scoping" && (
          <div>
            <CDEDocuments />
          </div>
        )}
        {project.currentAuditStage === "scoping" && (
          <div>
            <InScopeAssets />
          </div>
        )}

        {project.currentAuditStage !== "scoping" &&
          project.currentAuditStage !== "complianceReport" && (
            <div>
              <Stakeholders />
            </div>
          )}
      </div>
    </div>
  );
};

export default DashboardAEPoC;
