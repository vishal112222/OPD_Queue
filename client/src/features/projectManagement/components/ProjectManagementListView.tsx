import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import useProjectManagementTable from '../hooks/useProjectManagementTable';
import { RootState } from '../../../redux/store';
import { deleteProject, setCurrentPage, setEditingProject } from '../../../redux/projectManagementSlice';
import { openEditProjectModal } from '../../../redux/EditProjectSlice';
import { IconButton, Switch, Tooltip } from '@mui/material';
import { Delete, Edit } from '@mui/icons-material';
import EnhancedTable from '../../../common/ui/EnhancedTable';
import Pagination from '../../../common/ui/Pagination';
import { closeDeleteModal, openDeleteModal } from '../../../redux/DeleteProjectModalSlice';
import DeleteProjectModal from './DeleteProjectModal';


interface Project {
  id: number,
  projectName: string,
  projectClient: string,
  projectManager: string,
  projectStatus: string,
  projectPriority: string
  projectCreatedAt: string,
  projectDueDate: string,
  projectDescription: string,
}

const ProjectManagementListView = () => {
  const dispatch = useDispatch();
  const { currentPageData, totalPages, currentPage, rowsPerPage, projects } = useProjectManagementTable();
  const isDeleteModalOpen = useSelector((state: RootState) => state.projectDeleteModal.isDeleteModalOpen);

  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  const handleEditClient = (project: Project) => {
    console.log("This is client from the handleEditClient", project);
    dispatch(setEditingProject(project));  // Save client to state
    dispatch(openEditProjectModal());   // Open modal
  };

  const handleDeleteProject = (projectId: number) => {
    setSelectedProjectId(projectId);
    dispatch(openDeleteModal());
  };

  const columns = [
    { key: "projectName", header: "Project Name" },
    { key: "projectClient", header: "Client" },
    { key: "projectManager", header: "Manager" },
    { key: "projectStatus", header: "Status" },
    { key: "projectPriority", header: "Priority" },
    { key: "projectCreatedAt", header: "Created At" },
    { key: "projectDueDate", header: "Due Date" },
    { key: "projectDescription", header: "Description" },
    {
      key: "projectStatus",
      header: "Status",
      render: (_, row) => (
        <Tooltip title={row.projectStatus}>
          <Switch
            checked={row.projectStatus === "Active"}
            // disabled
            sx={{
              "& .MuiSwitch-switchBase.Mui-checked": {
                color: "green", // Thumb color when active
              },
              "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                backgroundColor: "green", // Track color when active
              },
            }}
          />
        </Tooltip>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (_, row) => (
        <>
          <IconButton onClick={() => handleEditClient(row)}>
            <Edit />
          </IconButton>
          <IconButton onClick={() => {
            handleDeleteProject(row.id);
          }}>
            <Delete color='error' />
          </IconButton>
        </>
      ),
    },
  ]


  return (
    <div style={{ marginTop: "20px" }}>
      <EnhancedTable
        columns={columns}
        data={currentPageData}
        showCheckbox={true}
        idField="id"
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
        projectId={selectedProjectId}
        onDelete={() => {dispatch(deleteProject(selectedProjectId));
          dispatch(closeDeleteModal());
        }}
      />
    </div>
  )
}

export default ProjectManagementListView
