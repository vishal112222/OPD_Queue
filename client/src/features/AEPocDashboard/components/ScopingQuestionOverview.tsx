import { CheckCircle, Clock } from 'lucide-react';
import styles from './ScopingQuestionOverview.module.css';
import useDashboard from '../useDashboard';

const DepartmentProgress1 = () => {
  const { project } = useDashboard();

  const currentStage = project?.currentAuditStage?.toLowerCase();
  const isScopingStage = currentStage === 'scoping';

//   if (!isScopingStage) {
//     return null; // 👈 return fallback so component is valid
//   }

  const total = project?.scopingQSTRNRData?.[0]?.length || 4;
  const completed = project?.completedQuestionnaires || 1;
  const pending = total - completed;
  const completedPercent = total ? Math.round((completed / total) * 100) : 0;
  const pendingPercent = 100 - completedPercent;

  return (
    <div className={styles.scopingWrapper}>
      <h2 className={styles.mainTitle}>Scoping Questionnaire Overview</h2>

      <div className={styles.scopingGrid}>
        {/* Completed */}
        <div className={styles.scopingCardNew}>
          <div className={styles.cardHeaderRow}>
            <CheckCircle className={styles.completedIcon} />
            <span className={styles.count}>{completed}</span>
          </div>

          <p className={styles.label}>Completed Questionnaires</p>

          <div className={styles.progressTrack}>
            <div
              className={styles.progressGreen}
              style={{ width: `${completedPercent}%` }}
            />
          </div>

          <p className={styles.percentText}>
            {completedPercent}% of total questionnaires
          </p>
        </div>

        {/* Pending */}
        <div className={styles.scopingCardNew}>
          <div className={styles.cardHeaderRow}>
            <Clock className={styles.pendingIcon} />
            <span className={styles.count}>{pending}</span>
          </div>

          <p className={styles.label}>Pending Questionnaires</p>

          <div className={styles.progressTrack}>
            <div
              className={styles.progressOrange}
              style={{ width: `${pendingPercent}%` }}
            />
          </div>

          <p className={styles.percentText}>
            {pendingPercent}% of total questionnaires
          </p>
        </div>
      </div>
    </div>
  );
};

export default DepartmentProgress1;
