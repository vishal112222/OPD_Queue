import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import { selectFilteredProjects, setEditingProject } from "../../../redux/projectManagementSlice";
import { useState } from "react";
import { openEditProjectModal } from "../../../redux/EditProjectSlice";
import { openDeleteModal } from "../../../redux/DeleteProjectModalSlice";
import useAxios from "../../../api/useAxios";
export interface Project {
    projectId: number; 
      name: string;
      projectStage: string;
      qsa: string;
      qsaAssignedDate: string;
      lastUpdated: string;
      aePOC:string;
      status?: string;
  }
export const useProjectManagementTable = () => {
    const axiosInstance = useAxios();
    const dispatch = useDispatch<AppDispatch>();
    const filteredProjects = useSelector(selectFilteredProjects);
    const currentPage = useSelector((state: RootState) => state.projectManagement.currentPage);
    const rowsPerPage = useSelector((state: RootState) => state.projectManagement.rowsPerPage);
      const [selectedProject, setSelectedProject] = useState<Project | null>(null);
        const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const isDeleteModalOpen = useSelector(
    (state: RootState) => state.projectDeleteModal.isDeleteModalOpen
  );
    const loading = useSelector(
    (state: RootState) => state.projectManagement.loading
  );
    const error = useSelector(
    (state: RootState) => state.projectManagement.error
  );
    const [selectedProjectId, setSelectedProjectId] = useState<number | null>(
    null
  );
    const totalPages = Math.ceil(filteredProjects.length / rowsPerPage);

    const currentPageData = filteredProjects.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );
     const handleMenuOpen = (
        event: React.MouseEvent<HTMLElement>,
        project: Project
      ) => {
        setAnchorEl(event.currentTarget);
        setSelectedProject(project);
      };
    
      const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedProject(null);
      };
    const handleEditClient = (project: Project) => {
        dispatch(setEditingProject(project));
        dispatch(openEditProjectModal());
      };


      const handleEditProject = () => {
        if (selectedProject) {
          dispatch(setEditingProject(selectedProject));
          dispatch(openEditProjectModal());
        }
        handleMenuClose();
      };
    
  const handleDeleteProject = (projectId: number) => {
    setSelectedProjectId(projectId);
    dispatch(openDeleteModal(true));
  };

    return { projects: filteredProjects,loading,anchorEl,handleEditProject, handleMenuOpen,handleMenuClose,error,selectedProject,setSelectedProject,dispatch,axiosInstance, currentPageData, totalPages, currentPage, rowsPerPage ,isDeleteModalOpen,handleDeleteProject ,selectedProjectId,setSelectedProjectId,handleEditClient};
}

export default useProjectManagementTable;