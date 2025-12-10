import { CheckCircle, Clock,  TriangleAlert } from "lucide-react";
import SelectDropdown from "../../common/ui/SelectDropdown";
import AuditTimeline from "./components/AuditTimeline";
import DepartmentProgress from "./components/DepartmentProgress";
import Stakeholders from "./components/Stakeholders";
import styles from "./dashboard.module.css";
import useDashboard from "./useDashboard"
import DepartmentProgress1 from "./components/ScopingQuestionOverview";
import CDEDocuments from "./components/CDEDocuments";
import InScopeAssets from "./components/InScopeAssets";

const DashboardAEPoC = () => {
  const {
    project,
    submittedCount,
    totalAssessments,
    complianceType,
    handleComplianceChange,
    istTime,
    totalGaps,
    completedGaps,
  } = useDashboard();

  const currentPhase: string = project?.currentAuditStage || "asessment";
  if (!project) return <div>Loading...</div>;

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.headerIcon}>
              {/* <span className={styles.headerIconText}>🏦</span> */}
            </div>
            <div className={styles.headerTitle}>{project.projectName}</div>
          </div>

          <div className={styles.headerRight}>
            <SelectDropdown
              title="This Month"
              options={[
                { value: "PCIDSS", label: "PCI DSS" },
                { value: "ISO27001", label: "ISO 27001" },
                { value: "SOC2", label: "SOC 2" },
                { value: "HIPAA", label: "HIPAA" },
                { value: "GDPR", label: "GDPR" },
              ]}
              value={complianceType}
              onChange={handleComplianceChange}
            />
        
          </div>
        </div>
  
        {/* Main Grid */}
        <div className={styles.mainGrid}>
          {/* Project Status */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>Project Status & Timeline</h3>
            </div>

            <div className={styles.cardContent}>
              <p className={styles.statusText}>Started: {istTime}</p>

              {/* Conditionally render End Date */}
            

  
            </div>
          </div>

          {/* Progress */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>Progress</h3>
            </div>
            <div className={styles.cardContent}>
           
          
              <div className={styles.progressSubtext}>4 Total Phases</div>
            </div>
          </div>

          {/* Assessment Status */}
          {/* <div className={styles.card}>
            <div className={styles.cardHeader}>
              <AlertCircle className={styles.cardIcon} />
              <h3 className={styles.cardTitle}>Assessment status</h3>
            </div>
            <div className={styles.assessmentContent}>
              <div className={styles.assessmentRow}>
                <span className={styles.assessmentLabel}>Total Assessments</span>
                <span className={styles.assessmentValue}>{totalAssessments}</span>
              </div>
              <div className={styles.assessmentRow}>
                <div className={styles.assessmentIconLabel}>
                  <CheckCircle className={`${styles.assessmentIcon} ${styles.assessmentIconGreen}`} />
                  <span className={styles.assessmentTextGreen}>Submitted</span>
                </div>
                <span className={styles.assessmentValueGreen}>{submittedCount}</span>
              </div>
              <div className={styles.assessmentRow}>
                <div className={styles.assessmentIconLabel}>
                  <Clock className={`${styles.assessmentIcon} ${styles.assessmentIconYellow}`} />
                  <span className={styles.assessmentTextYellow}>All Pending</span>
                </div>
                <span className={styles.assessmentValueYellow}>{totalAssessments-submittedCount}</span>
              </div>
            </div>
          </div> */}

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <TriangleAlert  className={styles.cardIcon} />
              <h3 className={styles.cardTitle}>
                {currentPhase === "gap"
                  ? "Gap Status"
                  : currentPhase === "assessment"
                  ? "Assessment Status"
                  : "Phase Status"}
              </h3>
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
        <div >
          <AuditTimeline />
        </div>
        {/* {project.currentAuditStage !== "scoping" &&(
        <div >
          <DepartmentProgress />
        </div>
        )} */}
        <div >
          <DepartmentProgress1 />
        </div>
        <div >
          <CDEDocuments />
        </div>
        {project.currentAuditStage === "scoping" &&(
        <div >
          <InScopeAssets />
        </div>
        )}
        {project.currentAuditStage !== "scoping" && project.currentAuditStage !== "roc" &&(
        <div >
          <Stakeholders />
        </div>
        )}
      </div>
    </div>
  );
};

export default DashboardAEPoC;
