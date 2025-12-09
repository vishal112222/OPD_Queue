import { useEffect } from "react";
import useProjectManagementTable from "../hooks/useProjectManagementTable";
import {
  deleteProject,
  fetchProjects,
} from "../../../redux/projectManagementSlice";
import { IconButton, Typography } from "@mui/material";
import EnhancedTable from "../../../common/ui/EnhancedTable";
import Pagination from "../../../common/ui/Pagination";
import { closeDeleteModal } from "../../../redux/DeleteProjectModalSlice";
import DeleteProjectModal from "./DeleteProjectModal";
import styles from "../ProjectManagement.module.css";
import { Project } from "../../../redux/projectManagementSlice";
import { NavLink } from "react-router-dom";
import { AlertColor } from "@mui/material/Alert";
import { RootState, useAppSelector } from "../../../redux/store";
import { ChevronsUpDown, Pencil, Trash2 } from "lucide-react";
import SortMenu from "../../../common/ui/SortMenu";

const ProjectManagementListView: React.FC<{
  showSnackbar: (msg: string, severity?: AlertColor) => void;
}> = ({ showSnackbar }) => {
  const {
    projects,
    currentPage,
    totalCount,
    totalPages,
    rowsPerPage,
    isDeleteModalOpen,
    selectedProjectId,
    handleDeleteProject,
    dispatch,
    axiosInstance,
    handleEditProjectFromTable,
    handlePageChange,
    setAnchorEl,
    handleSortSelect,
    handleSortClick,
    sortOption,
    isSortOpen,
    anchorEl,
  } = useProjectManagementTable();

  const { projectStatus, projectStage, ongoingProjects, qsa, search, sort } =
    useAppSelector((state: RootState) => state.projectManagement);

  useEffect(() => {
    dispatch(
      fetchProjects({
        axiosInstance,
        page: currentPage,
        limit: 6,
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

  const columns = [
    {
      key: "projectName",
      header: (
        <div className={styles.sortIconlist} onClick={handleSortClick}>
          Project Name
          <ChevronsUpDown size={16} className={styles.sortIconlisticonUD} />
        </div>
      ),
      render: (_: number, row: Project) => (
        <Typography className={styles.projectName}>
          {row.projectName}
        </Typography>
      ),
    },
    {
      key: "currentAuditStage",
      header: "Project Stage",
      render: (_: number, row: Project) => (
        <Typography className={styles.name}>
          {row.currentAuditStage
            ? row.currentAuditStage.charAt(0).toUpperCase() +
              row.currentAuditStage.slice(1)
            : ""}
        </Typography>
      ),
    },
    {
      key: "QSA",
      header: "QSA",
      render: (_: number, row: Project) => (
        <div className={styles.name}>
          {row.assignedTo?.find((entity) => entity.role === "QSA")?.name || "—"}
        </div>
      ),
    },
    {
      key: "qsaAssignedDate",
      header: (
        <div className={styles.sortIconlist} onClick={handleSortClick}>
          QSA Assigned Date
          <ChevronsUpDown size={16} className={styles.sortIconlisticonUD} />
        </div>
      ),
      render: (_: number, row: Project) => (
        <Typography>
          {row.createDtTime
            ? new Date(row.createDtTime).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
            : "—"}
        </Typography>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (_: number, row: Project) => (
        <span
          className={
            row.status === "Inactive"
              ? styles.inactiveStatusGrid
              : styles.activeStatusGrid
          }
        >
          {row.status}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (_: number, row: Project) => (
        <>
          <IconButton onClick={() => handleDeleteProject(row._id || "")}>
            <Trash2 className={styles.tableIcon} size={18} strokeWidth={1.5} />
          </IconButton>

          <IconButton onClick={() => handleEditProjectFromTable(row)}>
            <NavLink to={`/landing/createNewProject`}>
              <Pencil
                className={styles.tableIcon}
                size={18}
                strokeWidth={1.5}
              />
            </NavLink>
          </IconButton>
        </>
      ),
    },
  ];

  return (
    <div className={styles.listViewContainer}>
      <EnhancedTable
        columns={columns}
        data={projects}
        showCheckbox={false}
        idField="_id"
      />

      <SortMenu
        anchorEl={anchorEl}
        open={isSortOpen}
        onClose={() => setAnchorEl(null)}
        sortOption={sortOption}
        onSelect={handleSortSelect}
      />

      <div className={styles.paginationContainer}>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={rowsPerPage}
          totalItems={totalCount}
          onPageChange={handlePageChange}
        />
      </div>
      <DeleteProjectModal
        open={isDeleteModalOpen}
        onClose={() => dispatch(closeDeleteModal())}
        projectId={selectedProjectId ?? ""}
        showSnackbar={showSnackbar}
        onDelete={() => {
          if (selectedProjectId) {
            dispatch(deleteProject(selectedProjectId));
            dispatch(closeDeleteModal());
          }
        }}
      />
    </div>
  );
};

export default ProjectManagementListView;
