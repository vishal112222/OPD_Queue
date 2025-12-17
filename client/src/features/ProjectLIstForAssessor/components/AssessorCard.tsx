import { Card, CardContent, Chip, Typography } from "@mui/material";
import style from "../components/Styles/Assessor.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import useAssessor from "../useAssessor";
import useAxios from "../../../api/useAxios";
import { getClientSignedGetUrl } from "../../../api/client";

const PLACEHOLDER_IMAGE =
  "https://via.placeholder.com/40x40/4CAF50/FFFFFF?text=HD";

const AssessorCard = () => {
  const { handleViewProject, projects } = useAssessor();
  const axiosInstance = useAxios();

  /** ======================
   * Client logo handling
   ====================== */
  const [clientImages, setClientImages] = useState<Record<string, string>>({});

  const fetchClientImage = async (filename: string) => {
    const response = await getClientSignedGetUrl(axiosInstance, filename);
    return response.data.signedUrl as string;
  };

  useEffect(() => {
    if (!projects || projects.length === 0) return;

    const loadImages = async () => {
      const imageMap: Record<string, string> = {};

      await Promise.all(
        projects.map(async (project) => {
          const projectId = project?._id;
          const logo = project?.clientInfo?.companyLogo;

          if (!projectId || !logo || clientImages[projectId]) return;

          try {
            const url = await fetchClientImage(logo);
            imageMap[projectId] = url;
          } catch (error) {
            console.error("Failed to fetch client image", error);
          }
        })
      );

      if (Object.keys(imageMap).length > 0) {
        setClientImages((prev) => ({ ...prev, ...imageMap }));
      }
    };

    loadImages();
  }, [projects]);

  return (
    <div className={style.gridCardProject}>
      {projects && projects.length > 0 ? (
        projects.map((project) => (
          <Card key={project?._id} className={style.auditCard}>
            <CardContent className={style.cardContent}>
              <div className={style.cardHeader}>
                <div className={style.headerRow}>
                  <div className={style.leftSection}>
                    <img
                      src={project._id &&
                        clientImages[project?._id] || PLACEHOLDER_IMAGE
                      }
                      alt={project?.projectName}
                      className={style.avatarImage}
                    />

                    <Typography variant="h6" className={style.auditTitle}>
                      {project?.projectName}
                    </Typography>
                  </div>

                  <Chip
                    label={project?.currentAuditStage}
                    className={style.statusChip}
                    size="small"
                  />
                </div>
              </div>

              <div className={style.detailsSection}>
                <div className={style.detailRow}>
                  <Typography className={style.detailLabel}>
                    <span className={style.CarddetailLabel}>
                      Assigned On:
                    </span>{" "}
                    {project?.createDtTime
                      ? new Date(project.createDtTime).toLocaleDateString()
                      : "N/A"}
                  </Typography>
                </div>

                <div className={style.detailRow}>
                  <Typography className={style.detailLabel}>
                    <span className={style.CarddetailLabel}>
                      PMO/Business Team:
                    </span>{" "}
                    {project?.clientInfo?.pocName}
                  </Typography>
                </div>

                <div className={style.detailRow}>
                  <Typography className={style.detailLabel}>
                    <span className={style.CarddetailLabel}>
                      Auditor assigned:
                    </span>{" "}
                    {project?.assignedTo
                      ?.filter((auditor) => auditor.role === "QSA")
                      .map((auditor) => auditor.name)
                      .join(", ") || "N/A"}
                  </Typography>
                </div>
              </div>

              <div className={style.actionSection}>
                <PrimaryButton
                  onClick={() => handleViewProject(project)}
                  endIcon={<ArrowRight size={16} />}
                >
                  Continue
                </PrimaryButton>
              </div>
            </CardContent>
          </Card>
        ))
      ) : (
        <Typography variant="body1" className={style.noProjects}>
          No projects found.
        </Typography>
      )}
    </div>
  );
};

export default AssessorCard;
