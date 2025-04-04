import { useEffect } from "react";
import useProjectManagementTable from "../hooks/useProjectManagementTable";
import {
  deleteProject,
  fetchProjects,
  setCurrentPage,
} from "../../../redux/projectManagementSlice";
import { IconButton } from "@mui/material";
import { AccountBalance, Delete, Edit } from "@mui/icons-material";
import EnhancedTable from "../../../common/ui/EnhancedTable";
import Pagination from "../../../common/ui/Pagination";
import { closeDeleteModal } from "../../../redux/DeleteProjectModalSlice";
import DeleteProjectModal from "./DeleteProjectModal";
import styles from "../ProjectManagement.module.css";
import { Project } from "../../../redux/projectManagementSlice";

const ProjectManagementListView: React.FC = () => {
  const {
    currentPageData,
    totalPages,
    currentPage,
    rowsPerPage,
    projects,
    isDeleteModalOpen,
    selectedProjectId,
    handleDeleteProject,
    handleEditClient,
    dispatch,
    axiosInstance,
  } = useProjectManagementTable();

  useEffect(() => {
    dispatch(fetchProjects(axiosInstance));
  }, [dispatch]);

  const columns = [
    {
      key: "projectName",
      header: "Name",
      render: (_: number, row: Project) => (
        <div className={styles.name}>
          <AccountBalance /> {row.projectName}
        </div>
      ),
    },
    { key: "currentAuditStage", header: "Project Stage" },
    { key: "QSA", header: "QSA" },
    { key: "qsaAssignedDate", header: "QSA Assigned date" },
    { key: "updateDtTime", header: "Last Updated" },
    // { key: "auditEntity", header: "AE POC"},
    {
      key: "status",
      header: "Status",
      render: (_: number, row: Project) => (
        <div
          className={
            row.status === "Active"
              ? styles.activeStatus
              : styles.inactiveStatus
          }
        >
          {row.status === "Active" ? "Active" : "Inactive"}
        </div>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (_: number, row: Project) => (
        <>
          <IconButton onClick={() => handleEditClient(row)}>
            <Edit className={styles.tableIcon} />
          </IconButton>
          <IconButton onClick={() => handleDeleteProject(row._id)}>
            <Delete className={styles.tableIcon} />
          </IconButton>
        </>
      ),
    },
  ];

  return (
    <div className={styles.listViewContainer}>
      <EnhancedTable
        columns={columns}
        data={currentPageData}
        showCheckbox={false}
        idField="projectId"
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={rowsPerPage}
        totalItems={projects.length}
        onPageChange={(page) => dispatch(setCurrentPage(page))}
      />

      <DeleteProjectModal
        open={isDeleteModalOpen}
        onClose={() => dispatch(closeDeleteModal())}
        projectId={selectedProjectId ?? ""}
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
