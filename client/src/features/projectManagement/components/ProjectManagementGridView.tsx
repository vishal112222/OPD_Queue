import { useEffect } from "react";
import {
  deleteProject,
  fetchProjects,
} from "../../../redux/projectManagementSlice";
import { closeDeleteModal } from "../../../redux/DeleteProjectModalSlice";
import {
  Box,
  Card,
  CardActions,
  Grid,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  CircularProgress,
  Divider,
} from "@mui/material";
import DeleteProjectModal from "./DeleteProjectModal";
import { MoreHoriz } from "@mui/icons-material";
import styles from "./ProjectManagementGridView.module.css";
import useProjectManagementTable from "../hooks/useProjectManagementTable";
import { Project } from "../../../redux/projectManagementSlice";
import { AlertColor } from "@mui/material/Alert";
import { useNavigate } from "react-router-dom";
import { RootState, useAppSelector } from "../../../redux/store";
import Pagination from "../../../common/ui/Pagination";
import pciLogo from "../../../common/assets/pci.jpg";
import { Pencil, Trash2 } from "lucide-react";

const ProjectManagementGridView: React.FC<{
  showSnackbar: (msg: string, severity?: AlertColor) => void;
}> = ({ showSnackbar }) => {
  const {
    isDeleteModalOpen,
    projects,
    currentPage,
    handlePageChange,
    totalCount,
    rowsPerPage,
    totalPages,
    axiosInstance,
    dispatch,
    error,
    loading,
    selectedProjectId,
    selectedProject,
    anchorEl,
    handleMenuClose,
    handleMenuOpen,
    handleDeleteProject,
    handleEditProjectFromTable,
  } = useProjectManagementTable();

  const { projectStatus, projectStage, ongoingProjects, qsa, search, sort } =
    useAppSelector((state: RootState) => state.projectManagement);

  useEffect(() => {
    dispatch(
      fetchProjects({
        axiosInstance,
        page: currentPage,
        limit: 5,
        projectStatus,
        projectStage,
        ongoingProjects,
        qsa,
        search,
        sort,
      })
    );
  }, [
    dispatch,
    axiosInstance,
    currentPage,
    projectStatus,
    projectStage,
    ongoingProjects,
    qsa,
    search,
    sort,
  ]);

  const navigate = useNavigate();

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="200px"
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="200px"
      >
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }
  return (
    <>
      <Grid container  className={styles.gridContainer}>
        {projects.map((project: Project) => (
          <Grid
            item
            className={styles.gridcardContainer}
            key={project._id}
          >
            <Card className={styles.gridCard}>
              <div className={styles.cardHeaderContainer}>
              
                  <div className={styles.cardContentContainer}>
                    <div className={styles.imgTitle}>
                    <img src={pciLogo} alt="img" />
                    <Typography variant="h2" className={styles.projectName}>
                      {project.projectName}
                    </Typography>
                    </div>
                  <Typography variant="body2" className={styles.roleContainer}>
                    {project?.currentAuditStage}
                  </Typography>
                  </div>
               

                <Divider />
                <Box  className={styles.datafiled} >
                  <Typography variant="body2" className={styles.data}>
                    QSA:
                    <span className={styles.dataText}>
                    {" "}
                    {
                      project.assignedTo?.find(
                        (entity) => entity.role === "QSA"
                      )?.name
                    }
                    </span>
                  </Typography>

                  <Typography variant="body2" className={styles.data}>
                    QSA Assigned Date:
                    <span className={styles.dataText}>
                    {" "}
                    {new Date(project.updateDtTime).toLocaleDateString(
                      "en-GB",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }
                    )}
                    </span>
                  </Typography>
                </Box>
                
              </div>
              <Divider />
              <CardActions className={styles.cardActions}>
                <div
                  className={
                    project.status === "Inactive"
                      ? styles.inactiveStatusGrid
                      : styles.activeStatusGrid
                  }
                >
                  {project.status}
                </div>
                <IconButton onClick={(event) => handleMenuOpen(event, project)}>
                  <MoreHoriz />
                </IconButton>
              </CardActions>
            </Card>
          </Grid>
        ))}

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
        >
          <MenuItem
            onClick={() => {
              if (selectedProject) {
                handleEditProjectFromTable(selectedProject);
                navigate("/landing/createNewProject");
              }
            }}
          >
            <Pencil fontSize="small" className={styles.menuIcon} /> Edit
          </MenuItem>
          <MenuItem
            onClick={() =>
              selectedProject && handleDeleteProject(selectedProject._id || "")
            }
          >
            <Trash2 fontSize="small" className={styles.deleteIcon} /> Delete
          </MenuItem>
        </Menu>

        <DeleteProjectModal
          open={isDeleteModalOpen}
          onClose={() => dispatch(closeDeleteModal())}
          projectId={selectedProjectId}
          showSnackbar={showSnackbar}
          onDelete={() => {
            if (selectedProjectId) {
              dispatch(deleteProject(selectedProjectId));
              dispatch(closeDeleteModal());
            }
          }}
        />
      </Grid>

      <div>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={rowsPerPage}
          totalItems={totalCount}
          onPageChange={handlePageChange}
        />
      </div>
    </>
  );
};

export default ProjectManagementGridView;
