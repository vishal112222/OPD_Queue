// ProjectCard.tsx
import React from "react";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import styles from "../styles/PLHeader.module.css";
import { Project } from "../../../redux/projectManagementSlice";
import useQSAProject from "../hooks/useQSAProject";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const {handleStartAudit} = useQSAProject()
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "new":
        return styles.statusNew;
      case "in progress":
        return styles.statusInProgress;
      case "completed":
        return styles.statusCompleted;
      default:
        return styles.statusDefault;
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.title}>
          <div className={styles.companyTag}>{project.projectName}</div>
          <div
            className={`${styles.status} ${getStatusColor(
              project.status || ""
            )}`}
          >
            {project.status}
          </div>
        </div>
      </div>

      <div className={styles.details}>
        <div className={styles.detailRow}>
          {project.createDtTime && (
            <>
              <span className={styles.label}>Assigned On: </span>{" "}
              <span>
                {new Date(project.createDtTime).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </>
          )}
        </div>
        {project.createdByName && (
          <div className={styles.detailRow}>
            <>
              <span className={styles.label}>PMO: </span>{" "}
              <span>{project.createdByName}</span>
            </>
          </div>
        )}
      </div>

      {/* <Divider /> */}
      <div className={styles.cardFooter}>
        <PrimaryButton
          children={
            project?.currentAuditStage === "preScoping" ? "Start" : "Resume"
          }
          onClick={() => handleStartAudit(project)}
          className={styles.auditButton}
        />
      </div>
    </div>
  );
};

export default ProjectCard;
