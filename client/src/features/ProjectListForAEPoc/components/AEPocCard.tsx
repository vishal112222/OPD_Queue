import {
  Avatar,
  CardContent,
  Chip,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import style from "../components/AEPoc.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import { AppDispatch, RootState } from "../../../redux/store";
import { useDispatch, useSelector } from "react-redux";
import React, { useEffect, useState } from "react";
import useAxios from "../../../api/useAxios";
import {
  fetchProjectById,
  Project,
  selectComplianceType,
  selectPaginationState,
  setCurrentPage,
} from "../../../redux/projectManagementSlice";
import Pagination from "../../../common/ui/Pagination";
import { useNavigate } from "react-router-dom";
import { setSelectedProject } from "../../../redux/projectViewSlice";
import { ArrowRight, ChevronDown } from "lucide-react";
import { selectSelectedPhase } from "../../../redux/phaseSlice";
import { getClientSignedGetUrl } from "../../../api/client";

const PLACEHOLDER_IMAGE =
  "https://via.placeholder.com/40x40/4CAF50/FFFFFF?text=HD";

const AEPocCard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();
  const activeTab = useSelector((state: RootState) => state.projectManagement.activeTab);

  const loginUser = useSelector((state: RootState) => state.login.user);
  const { currentPage, totalPages, totalCount } = useSelector(
    selectPaginationState
  );
  const search = useSelector(
    (state: RootState) => state.projectManagement.search
  );
  const selectedPhase = useSelector(selectSelectedPhase);
  const complianceType = useSelector(selectComplianceType);

  const projects = useSelector(
    (state: RootState) => state.projectManagement.projects
  );

  /** ======================
   * Fetch projects
   ====================== */
  useEffect(() => {
    if (!loginUser?.id) return;

    dispatch(
      fetchProjectById({
        axiosInstance,
        userId: loginUser.id,
        role: loginUser.roles as string[],
        page: currentPage,
        limit: 5,
        search,
      })
    );
  }, [
    dispatch,
    axiosInstance,
    loginUser?.id,
    loginUser?.roles,
    currentPage,
    search,
  ]);

  const handlePageChange = (newPage: number) => {
    const validPage = Math.max(1, Math.min(newPage, totalPages));
    if (validPage !== currentPage) {
      dispatch(setCurrentPage(validPage));
    }
  };

  const handleViewProject = (project: Project) => {
    dispatch(setSelectedProject(project));
    navigate("/landing/aepoc-qstnr");
  };

  /** ======================
   * Filter projects
   ====================== */
  const filteredProjects =
    projects
      ?.filter((p) => p?.projectName)
      // Add activeTab filter
      .filter((p) => {
        if (activeTab === "Prior") {
          return p.status === "completed";
        } 
        if (activeTab === "Current") {
          return p.status !== "completed";
        }
      })
      .filter((p) => {
        if (selectedPhase) {
          const scopingList = p.scopingQSTRNRData || [];
          const matchPhase = scopingList.some(
            (q) =>
              q?.phase?.trim().toLowerCase() ===
              selectedPhase.trim().toLowerCase()
          );
          if (!matchPhase) return false;
        }

        if (!complianceType) return true;

        const scopingList = p.scopingQSTRNRData || [];
        const deviceList = p.device || [];

        const matchInScoping = scopingList.some(
          (q) =>
            q?.complianceType?.trim().toLowerCase() ===
            complianceType.trim().toLowerCase()
        );

        const matchInDevice = deviceList.some(
          (d) =>
            d?.questionnaire?.complianceType?.trim().toLowerCase() ===
            complianceType.trim().toLowerCase()
        );

        return matchInScoping || matchInDevice;
      }) || [];

  /** ======================
   * Client logo handling
   ====================== */
  const [clientImages, setClientImages] = useState<Record<string, string>>({});

  const fetchClientImage = async (filename: string) => {
    const response = await getClientSignedGetUrl(axiosInstance, filename);
    console.log("Fetched client image URL:", response);
    return response.data.signedUrl as string;
  };

  useEffect(() => {
    if (!filteredProjects.length) return;

    const loadImages = async () => {
      const imageMap: Record<string, string> = {};

      await Promise.all(
        filteredProjects.map(async (project) => {
          const projectId = project._id;
          const logo = project?.clientInfo?.companyLogo;

          if (!projectId || !logo || clientImages[projectId]) return;

          try {
            const url = await fetchClientImage(logo);
            imageMap[projectId] = url;
          } catch (error) {
            console.error("Failed to load client image", error);
          }
        })
      );

      if (Object.keys(imageMap).length > 0) {
        setClientImages((prev) => ({ ...prev, ...imageMap }));
      }
    };

    loadImages();
  }, [filteredProjects]);

  /** ======================
   * Menu
   ====================== */
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const openMenu = (event?: React.MouseEvent<HTMLElement>) => {
    if (!event) return;
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const closeMenu = () => setAnchorEl(null);

  const handleSelect = (docType: string) => {
    console.log("Selected:", docType);
    closeMenu();
  };

  return (
    <>
      <div className={style.cardContainer}>
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <div key={project._id} className={style.auditCard}>
              <CardContent className={style.cardContent}>
                <div className={style.cardHeader}>
                  <div className={style.titleSection}>
                    <div className={style.titleInfo}>
                      <Avatar className={style.avatar}>
                        <img
                          src={
                            (project._id && clientImages[project._id]) ||
                            PLACEHOLDER_IMAGE
                          }
                          alt={project.projectName}
                          className={style.avatarImage}
                        />
                      </Avatar>

                      <Typography className={style.auditTitle}>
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

                <div className={style.borderline} />

                <div className={style.detailsSection}>
                  <Typography className={style.detailLabel}>
                    <span className={style.bold}>Assigned On:</span>{" "}
                    {project.createDtTime
                      ? new Date(project.createDtTime).toLocaleDateString()
                      : "N/A"}
                  </Typography>

                  <Typography className={style.detailLabel}>
                    <span className={style.bold}>PMO/Business Team:</span>{" "}
                    {project.clientInfo?.pocName}
                  </Typography>

                  <Typography className={style.detailLabel}>
                    <span className={style.bold}>Auditor Assigned:</span>{" "}
                    {project.assignedTo
                      ?.filter((a) => a.role === "QSA")
                      .map((a) => a.name)
                      .join(", ") || "N/A"}
                  </Typography>
                </div>

                <div className={style.borderline2} />

                <div className={style.actionSection}>
                  {project.status === "completed" ? (
                    <PrimaryButton
                      onClick={openMenu}
                      endIcon={<ChevronDown size={15} />}
                    >
                      Download
                    </PrimaryButton>
                  ) : (
                    <PrimaryButton
                      onClick={() => handleViewProject(project)}
                      endIcon={<ArrowRight size={15} />}
                    >
                      Continue
                    </PrimaryButton>
                  )}

                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={closeMenu}
                    PaperProps={{ className: style.menuPaper }}
                  >
                    <MenuItem onClick={() => handleSelect("ROC")}>ROC</MenuItem>
                    <MenuItem onClick={() => handleSelect("AOC")}>AOC</MenuItem>
                    <MenuItem onClick={() => handleSelect("COC")}>COC</MenuItem>
                    <MenuItem onClick={() => handleSelect("Scope")}>
                      Scope Document
                    </MenuItem>
                  </Menu>
                </div>
              </CardContent>
            </div>
          ))
        ) : (
          <Typography className={style.noProjects}>
            No projects found.
          </Typography>
        )}
      </div>

      {filteredProjects.length > 0 && totalCount > 5 && (
        <div className={style.paginationContainer}>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={5}
            totalItems={totalCount}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </>
  );
};

export default AEPocCard;