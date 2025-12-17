import { CheckCircle, Clock } from "lucide-react";
import styles from "./ScopingQuestionOverview.module.css";
import useDashboard from "../useDashboard";
 
const ScopingQuestionOverview = () => {
  const { sqPending, sqSubmitted } = useDashboard();
  const totalScopingQuestions = sqSubmitted + sqPending;
 
  const submittedPercentage =
    totalScopingQuestions > 0
      ? Math.round((sqSubmitted / totalScopingQuestions) * 100)
      : 0;
 
  const pendingPercentage =
    totalScopingQuestions > 0
      ? Math.round((sqPending / totalScopingQuestions) * 100)
      : 0;
 
  return (
    <div className={styles.scopingWrapper}>
      <div className={styles.mainTitle}>Scoping Questionnaire Overview</div>
 
      <div className={styles.scopingGrid}>
        {/* Completed */}
        <div className={styles.scopingCardNew}>
          <div className={styles.cardHeaderRow}>
            <div className={styles.iconContainerComplete}>
              <CheckCircle className={styles.completedIcon} />
            </div>
            <div>
              <span className={styles.countCompleted}>{sqSubmitted}</span>
              <p className={styles.label}>Completed Questionnaires</p>
            </div>
          </div>
 
          <div className={styles.progressTrack}>
            <div
              className={styles.progressGreen}
              style={{ width: `${submittedPercentage}%` }}
            />
          </div>
 
          <p className={styles.percentText}>
            {submittedPercentage}% of total questionnaires
          </p>
        </div>
 
        {/* Pending */}
        <div className={styles.scopingCardNew}>
          <div className={styles.cardHeaderRow}>
            <div className={styles.iconContainerPend}>
              <Clock className={styles.pendingIcon} />
            </div>
            <div>
              <span className={styles.count}>{sqPending}</span>
              <p className={styles.label}>Pending Questionnaires</p>
            </div>
          </div>
 
          <div className={styles.progressTrack}>
            <div
              className={styles.progressOrange}
              style={{ width: `${sqPending}%` }}
            />
          </div>
 
          <p className={styles.percentText}>
            {pendingPercentage}% of total questionnaires
          </p>
        </div>
      </div>
    </div>
  );
};
 
export default ScopingQuestionOverview;