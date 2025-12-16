import {
  BarChart3,
  Bell,
  CheckCircle,
  Clock,
  Database,
  Folder,
  Server,
  User,
} from "lucide-react";
import SelectDropdown from "../../common/ui/SelectDropdown";
import AuditTimeline from "./components/AuditTimeline";
import Stakeholders from "./components/Stakeholders";
import styles from "./DashboardQSA.module.css";
import CDEDocuments from "./components/CDEDocuments";
import InScopeAssets from "./components/InScopeAssets";
import useDashboardQSA from "./useDashboardQSA";
import { Avatar } from "@mui/material";
import ScopeDocumentStatus from "./components/ScopeDocumentStatus";
import ScopingQuestionOverview from "./components/ScopingQuestionOverview";
import ROCStatusCard from "./components/ROCStatusCard";
import GapSubmissionTable from "./components/GapSubmissionTable";

const DashboardQSA = () => {
  const {
    project,
    submittedCount,
    totalAssessments,
    complianceType,
    handleComplianceChange,
    totalGaps,
    completedGaps,
    activeProjects,
    sqSubmitted,
    sqPending,
    devices,
    handleDownload,
    gaps,
    rocProgress,
    gapPhaseStarted,
    gapPhaseEnded,
  } = useDashboardQSA();

  const currentPhase: string = project?.currentAuditStage || "asessment";
  if (!project) return <div>Loading...</div>;

  const totalScopingQuestions = sqSubmitted + sqPending;
  const hasAssets = devices.length > 0;
  const hasQuestionnaires = totalScopingQuestions > 0;

  const scopingProgress =
    totalScopingQuestions > 0
      ? Math.round((sqSubmitted / totalScopingQuestions) * 100)
      : 0;

  let scopeStatus: "not_started" | "in_progress" | "completed" = "not_started";
  let scopeProgress = 0;

  if (hasQuestionnaires || hasAssets) {
    scopeStatus = "in_progress";
    scopeProgress = scopingProgress;
  }

  if (hasAssets && totalScopingQuestions > 0 && sqPending === 0) {
    scopeStatus = "completed";
    scopeProgress = 100;
  }

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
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

          <div className={styles.headerRight}>
            <SelectDropdown
              title="This Month"
              options={[]}
              value={complianceType}
              onChange={handleComplianceChange}
            />
          </div>
        </div>
        <div className={styles.mainGrid}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitleStatus}>Active Projects</h3>
              <div className={styles.iconWrapper1}>
                <Folder className={styles.folderIcon} />
              </div>
            </div>

            <div className={styles.cardContent}>
              <p className={styles.statusText}>{activeProjects}</p>
            </div>
          </div>

          {currentPhase === "assessment" || currentPhase === "gap" ? (
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitleStatus}>AE Assessors</h3>

                <div className={styles.iconWrapper2}>
                  <User className={styles.alerticon} />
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
            <div
              className={`${styles.card} ${
                currentPhase === "scoping" ? styles.hidden : ""
              }`}
            >
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitleStatus}>In Scope Asset Reference</h3>
                <div className={styles.iconWrapper1}>
                  <Database className={styles.folderIcon} />
                </div>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.statusText}>{devices.length}</div>
              </div>
            </div>
          )}

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitleStatus}>
                {currentPhase === "gap" || currentPhase === "roc"
                  ? "Gap Status overview"
                  : currentPhase === "assessment"
                  ? "Assessment status overview"
                  : "Scoping Questionnaire"}
              </h3>
              {currentPhase === "assessment" && (
                <div className={styles.iconWrapper2}>
                  <BarChart3 className={styles.alerticon} />
                </div>
              )}
              {currentPhase === "scoping" && (
                <div className={styles.iconWrapper2}>
                  <Server className={styles.alerticon} />
                </div>
              )}
              {currentPhase === "gap" && (
                <div className={styles.iconWrapper2}>
                  <Bell className={styles.alerticon} />
                </div>
              )}
            </div>

            {currentPhase === "gap" ? (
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
            ) : currentPhase === "roc" ? (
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
                <span className={styles.currentPhasetext}>
                  Current Phase:{" "}
                  <span className={styles.statusBadgeText}>
                    {project.currentAuditStage}
                  </span>
                </span>
                <div className={styles.assessmentRow}>
                  <p className={styles.currentPhasetext}>Status:</p>
                  <div className={styles.statusBadge}>
                    <span className={styles.statusBadgeText}>In Progress</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div>
          <AuditTimeline />
        </div>
        <div>
          {(project.currentAuditStage === "scoping" ||
            project.currentAuditStage === "assessment") && (
            <ScopingQuestionOverview />
          )}
        </div>
        {project.currentAuditStage === "roc" && (
          <div>
            <ROCStatusCard
              status={rocProgress === 100 ? "completed" : "in_progress"}
              startDate={gapPhaseStarted || ""}
              completedDate={gapPhaseEnded || ""}
              onDownload={handleDownload}
            />
          </div>
        )}

        {(project.currentAuditStage === "gap" ||
          project.currentAuditStage === "roc") && (
          <GapSubmissionTable
            gaps={gaps}
            currentAuditStage={currentPhase}
            rocProgress={rocProgress}
          />
        )}
        <div>
          {(project.currentAuditStage === "scoping" ||
            project.currentAuditStage === "assessment") && <CDEDocuments />}
        </div>

        {project.currentAuditStage === "assessment" && (
          <div>
            <InScopeAssets />
          </div>
        )}
        {(project.currentAuditStage === "scoping" ||
          project.currentAuditStage === "assessment") && (
          <div>
            <ScopeDocumentStatus
              status={scopeStatus}
              progress={scopeProgress}
            />
          </div>
        )}

        {project.currentAuditStage !== "roc" && (
          <div>
            <Stakeholders />
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardQSA;
