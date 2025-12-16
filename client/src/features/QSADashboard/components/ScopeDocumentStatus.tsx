import React from "react";
import { Clock, CheckCheck, FileText } from "lucide-react";
import styles from "./ScopeDocumentStatus.module.css";

const STATUS_CONFIG = {
  not_started: {
    title: "Not Started",
    description:
      "Scope documentation will begin once scoping questionnaires are completed and all assets are identified.",
    icon: <Clock />,
  },

  in_progress: {
    title: "In Progress",
    description:
      "Scope documentation is being finalized based on completed questionnaires and identified assets.",
    icon: <Clock />,
  },

  completed: {
    title: "Completed",
    description:
      "Scope documentation has been finalized based on completed questionnaires and identified assets.",
    icon: <CheckCheck />,
  },
};

const ScopeDocumentStatus = ({
  status = "not_started",
  progress = 0,
}: {
  status?: keyof typeof STATUS_CONFIG;
   progress?: number;
}) => {
  const cfg = STATUS_CONFIG[status];

  return (
    <div className={styles.wrapper}>
      <div className={styles.title}>Scope Document Status</div>

      <div className={styles.card}>
        <div className={styles.leftSection}>
          <div className={`${styles.circleIcon} ${styles[`bg_${status}`]}`}>
            {React.cloneElement(cfg.icon, {
              className: `${styles.dynamicIcon} ${styles[`color_${status}`]}`,
            })}
          </div>
        </div>

        <div className={styles.middleSection}>
          <div className={styles.statusHeader}>
            <h3
              className={`${styles.statusTitle} ${styles[`color_${status}`]}`}
            >
              {cfg.title}
            </h3>

            <div className={styles.progressWrapper}>
              <div
                className={`${styles.progressFill} ${styles[`bar_${status}`]}`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <p className={styles.subText}>{cfg.description}</p>
        </div>

        <div className={styles.rightsection}>
          <FileText
            size={40}
            className={`${styles.docIcon} ${styles[`color_${status}`]}`}
          />
        </div>
      </div>
    </div>
  );
};

export default ScopeDocumentStatus;
