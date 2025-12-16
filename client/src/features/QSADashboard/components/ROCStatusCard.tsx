import React from "react";
import { Clock, CheckCircle, Download, LucideIcon } from "lucide-react";
import styles from "./ROCStatusCard.module.css";

type StatusType = "in_progress" | "completed";

interface StatusConfig {
  title: string;
  description: string;
  extra: string;
  icon: LucideIcon;
  theme: string;
  statusLabel: string;
}

interface ROCStatusCardProps {
  status?: StatusType;
  startDate: string;
  completedDate?: string;
  onDownload?: () => void;
}

const STATUS_CONFIG: Record<StatusType, StatusConfig> = {
  in_progress: {
    title: "ROC Creation In Progress",
    description:
      "The Report on Compliance is currently being prepared by our team.",
    extra: "All audit phases have been completed successfully.",
    icon: Clock,
    theme: "orange",
    statusLabel: "Active",
  },

  completed: {
    title: "ROC Successfully Completed",
    description:
      "The Report on Compliance has been completed and is now available for download.",
    extra: "All audit phases have been successfully completed.",
    icon: CheckCircle,
    theme: "green",
    statusLabel: "Completed",
  },
};

const ROCStatusCard: React.FC<ROCStatusCardProps> = ({
  status = "in_progress",
  startDate,
  completedDate,
  onDownload,
}) => {
  const cfg = STATUS_CONFIG[status];
  const Icon = cfg.icon;
  const formatToIST = (date: string | Date) =>
    new Date(date).toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <div className={`${styles.card} ${styles[cfg.theme]}`}>
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <Icon className={styles.icon} />
        </div>

        <div className={styles.content}>
          <h3 className={styles.title}>{cfg.title}</h3>

          <div className={styles.descriptionRow}>
            <p>{cfg.description}</p>
            <p>{cfg.extra}</p>
          </div>

          <div className={styles.metaRow}>
            <span>
              <strong className={styles.completedDate}>Start Date:</strong>{" "}
              {formatToIST(startDate)}
            </span>

            {(status !== "in_progress" && completedDate) &&(
              <span>
                <strong className={styles.completedDate}>Completed Date:</strong> {formatToIST(completedDate)}
              </span>
            )}
            <span>
              <strong>Status:</strong>
              <span
                className={`${styles.badge} ${styles[cfg.theme + "Badge"]}`}
              >
                {cfg.statusLabel}
              </span>
            </span>
          </div>

          {status === "completed" && (
            <button className={styles.downloadBtn} onClick={onDownload}>
              <Download size={16} />
              Download ROC Report
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ROCStatusCard;
