import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "../../../redux/store";
import useProjectManagementTable from "../hooks/useProjectManagementTable";
import { RootState } from "../../../redux/store";
import {
  deleteProject,
  fetchProjects,
  setCurrentPage,
  setEditingProject,
} from "../../../redux/projectManagementSlice";
import { openEditProjectModal } from "../../../redux/EditProjectSlice";
import { IconButton } from "@mui/material";
import { AccountBalance, Delete, Edit } from "@mui/icons-material";
import EnhancedTable from "../../../common/ui/EnhancedTable";
import Pagination from "../../../common/ui/Pagination";
import {
  closeDeleteModal,
  openDeleteModal,
} from "../../../redux/DeleteProjectModalSlice";
import DeleteProjectModal from "./DeleteProjectModal";
import useAxios from "../../../api/useAxios";
import styles from "../ProjectManagement.module.css";

interface Project {
  projectId: number;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  assignedUsers: string[];
  createdBy: string;
  projectStatus: string;
  status?: string;
}

const ProjectManagementListView: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();
  const { currentPageData, totalPages, currentPage, rowsPerPage, projects } =
    useProjectManagementTable();
  const isDeleteModalOpen = useSelector(
    (state: RootState) => state.projectDeleteModal.isDeleteModalOpen
  );

  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(
    null
  );
  console.log("Selected project ID:", selectedProjectId);

  useEffect(() => {
    console.log("Dispatching fetchProjects");
    dispatch(fetchProjects(axiosInstance));
  }, [dispatch]);

  useEffect(() => {
    console.log("Current projects state:", projects);
  }, [projects]);

  const handleEditClient = (project: Project) => {
    dispatch(setEditingProject(project));
    dispatch(openEditProjectModal());
  };

  const handleDeleteProject = (projectId: number) => {
    setSelectedProjectId(projectId);
    dispatch(openDeleteModal(true));
  };

  const columns = [
    { key: "name", header: "Name", render: (_:number, row:Project) => <div className={styles.name}><AccountBalance/> {row.name}</div>},
    { key: "description", header: "Description" },
    { key: "startDate", header: "Start Date" },
    { key: "endDate", header: "End Date" },
    { key: "assignedUsers", header: "Assigned Users" },
    { key: "createdBy", header: "Created By" },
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
            <Edit className={styles.tableIcon}/>
          </IconButton>
          <IconButton onClick={() => handleDeleteProject(row.projectId)}>
            <Delete className={styles.tableIcon}/>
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
        projectId={selectedProjectId ?? 0}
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
