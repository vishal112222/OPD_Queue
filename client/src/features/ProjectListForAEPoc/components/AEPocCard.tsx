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
  // Add this import
} from "../../../redux/projectManagementSlice";
import Pagination from "../../../common/ui/Pagination";
import { useNavigate } from "react-router-dom";
import { setSelectedProject } from "../../../redux/projectViewSlice";
import { ArrowRight, ChevronDown } from "lucide-react";
import { selectSelectedPhase } from "../../../redux/phaseSlice";

const AEPocCard = () => {
  // Redirect to login if user is not logged in
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();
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

  useEffect(() => {
    dispatch(
      fetchProjectById({
        axiosInstance,
        userId: loginUser?.id as string,
        role: loginUser?.roles as string[],
        page: currentPage as number,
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
    complianceType,
  ]);

  const handlePageChange = (newPage: number) => {
    const validPage = Math.max(1, Math.min(newPage, totalPages));
    if (validPage !== currentPage) {
      dispatch(setCurrentPage(validPage));
    }
  };

  const handleViewProject = (project: Project) => {
    dispatch(setSelectedProject(project));

    if (project.currentAuditStage === "assessment") {
      // navigate("/landing/aepoc-assessment");
      navigate("/landing/aepoc-qstnr");
    } else {
      navigate("/landing/aepoc-qstnr");
    }
  };

  const filteredProjects =
    projects
      ?.filter((p) => p.projectName)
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

        const matchInScoping = scopingList.some((q) => {
          const projectCompliance = q?.complianceType?.trim().toLowerCase();
          const filterCompliance = complianceType.trim().toLowerCase();
          console.log(
            `Scoping - Comparing: "${projectCompliance}" === "${filterCompliance}"`
          );
          return projectCompliance === filterCompliance;
        });
        const matchInDevice = deviceList.some((d) => {
          const projectCompliance = d?.questionnaire?.complianceType
            ?.trim()
            .toLowerCase();
          const filterCompliance = complianceType.trim().toLowerCase();
          console.log(
            `Device - Comparing: "${projectCompliance}" === "${filterCompliance}"`
          );
          return projectCompliance === filterCompliance;
        });

        return matchInScoping || matchInDevice;
      }) || [];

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
        {filteredProjects && filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <div key={project._id} className={style.auditCard}>
              <CardContent className={style.cardContent}>
                <div className={style.cardHeader}>
                  <div className={style.titleSection}>
                    <div className={style.titleInfo}>
                      <Avatar className={style.avatar}>
                        <img
                          src="https://via.placeholder.com/40x40/4CAF50/FFFFFF?text=HD"
                          alt="HDFC"
                          className={style.avatarImage}
                        />
                      </Avatar>
                      <div>
                        <div>
                          <Typography className={style.auditTitle}>
                            {project.projectName}
                          </Typography>
                        </div>
                      </div>
                    </div>
                    <div>
                      <Chip
                        label={project.currentAuditStage}
                        className={style.statusChip}
                        size="small"
                      />
                    </div>
                  </div>
                </div>

                <div className={style.borderline} />

                <div className={style.detailsSection}>
                  <div className={style.detailRow}>
                    <Typography className={style.detailLabel}>
                      <span className={style.bold}>Assigned On:</span>{" "}
                      {project.createDtTime
                        ? new Date(project.createDtTime).toLocaleDateString()
                        : "N/A"}
                    </Typography>
                  </div>

                  <div className={style.detailRow}>
                    <Typography className={style.detailLabel}>
                      <span className={style.bold}>PMO/Business Team: </span>
                      {project.clientInfo?.pocName}
                    </Typography>
                  </div>

                  <div className={style.detailRow}>
                    <Typography className={style.detailLabel}>
                      <span className={style.bold}> Auditor Assigned:</span>{" "}
                      {project.assignedTo
                        ?.filter((auditor) => auditor.role === "QSA")
                        .map((auditor) => auditor.name)
                        .join(", ") || "N/A"}
                    </Typography>
                  </div>
                </div>

                <div className={style.borderline2} />

                <div className={style.actionSection}>
                  <div className={style.actionSection}>
                    {project.status === "completed" ? (
                      <PrimaryButton
                        children="Download"
                        onClick={openMenu}
                        endIcon={<ChevronDown size={15} />}
                      />
                    ) : (
                      <PrimaryButton
                        children="Continue"
                        onClick={() => handleViewProject(project)}
                        endIcon={<ArrowRight size={15} />}
                      />
                    )}
                    <Menu
                      anchorEl={anchorEl}
                      open={Boolean(anchorEl)}
                      onClose={closeMenu}
                      PaperProps={{
                        className: style.menuPaper,
                      }}
                    >
                      <MenuItem onClick={() => handleSelect("ROC")}>
                        ROC
                      </MenuItem>
                      <MenuItem onClick={() => handleSelect("AOC")}>
                        AOC
                      </MenuItem>
                      <MenuItem onClick={() => handleSelect("COC")}>
                        COC
                      </MenuItem>
                      <MenuItem onClick={() => handleSelect("Scope")}>
                        Scope Document
                      </MenuItem>
                    </Menu>
                  </div>
                </div>
              </CardContent>
            </div>
          ))
        ) : (
          <Typography variant="body1" className={style.noProjects}>
            No projects found.
          </Typography>
        )}
      </div>
      <div>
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
      </div>
    </>
  );
};

export default AEPocCard;
