import { Card, CardContent, Chip, Typography } from "@mui/material";
import style from "../components/Styles/Assessor.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
// import { RootState } from "../../../redux/store";
// import { useSelector } from "react-redux";
// import { useEffect } from "react";
// import {
//   fetchProjectById,
//   selectPaginationState,
//   selectFilteredProjects,
// } from "../../../redux/projectManagementSlice";
import useAssessor from "../useAssessor";
import { ArrowRight } from 'lucide-react';

const AssessorCard = () => {
  const {  handleViewProject,projects } =
    useAssessor();

 




  return (
    <>
      {projects && projects.length > 0 ? (
        projects.map((project) => (
          <Card key={project._id} className={style.auditCard}>
            <CardContent className={style.cardContent}>
              <div className={style.cardHeader}>
                <div className={style.headerRow}>
                  <div className={style.leftSection}>
                    <img
                      src="https://via.placeholder.com/40x40/4CAF50/FFFFFF?text=HD"
                      alt="HDFC"
                      className={style.avatarImage}
                    />

                    <Typography variant="h6" className={style.auditTitle}>
                      {project.projectName}
                    </Typography>
                  </div>

                  <Chip
                    label={project.currentAuditStage}
                    className={style.statusChip}
                    size="small"
                  />
                </div>
              </div>

              <div className={style.detailsSection}>
                <div className={style.detailRow}>
                  <Typography className={style.detailLabel}>
                    <span className={style.CarddetailLabel}>Assigned On:</span>{" "}
                    {project.createDtTime
                      ? new Date(project.createDtTime).toLocaleDateString()
                      : "N/A"}
                  </Typography>
                </div>

                <div className={style.detailRow}>
                  <Typography className={style.detailLabel}>
                    <span className={style.CarddetailLabel}>PMO/Business Team:</span> {project.clientInfo?.pocName}
                  </Typography>
                </div>

                <div className={style.detailRow}>
                  <Typography className={style.detailLabel}>
                    <span className={style.CarddetailLabel}>Auditor assigned:</span>{" "}
                    {project.assignedTo
                      ?.filter((auditor) => auditor.role === "QSA")
                      .map((auditor) => auditor.name)
                      .join(", ") || "N/A"}
                  </Typography>
                </div>
              </div>

              <div className={style.actionSection}>
                <PrimaryButton
                  children="View Project"
                  onClick={() => handleViewProject(project)}
                  endIcon={<ArrowRight size={16} />}
                />
              </div>
            </CardContent>
          </Card>
        ))
      ) : (
        <Typography variant="body1" className={style.noProjects}>
          No projects found.
        </Typography>
      )}
    </>
  );
};

export default AssessorCard;
