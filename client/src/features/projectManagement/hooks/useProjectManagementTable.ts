import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import { Project, selectFilteredProjects, setEditingProject } from "../../../redux/projectManagementSlice";
import { useState } from "react";
import { openDeleteModal } from "../../../redux/DeleteProjectModalSlice";
import useAxios from "../../../api/useAxios";

export const useProjectManagementTable = () => {
    const axiosInstance = useAxios();
    const dispatch = useDispatch<AppDispatch>();
    const filteredProjects = useSelector(selectFilteredProjects);
    const currentPage = useSelector((state: RootState) => state.projectManagement.currentPage);
    const rowsPerPage = useSelector((state: RootState) => state.projectManagement.rowsPerPage);
      const [selectedProject, setSelectedProject] = useState<Project>();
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
    const [selectedProjectId, setSelectedProjectId] = useState<string>("");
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
        setSelectedProject({} as Project);
      };
    const handleEditClient = (project: Project) => {
        dispatch(setEditingProject(project));
      };


      const handleEditProject = () => {
        if (selectedProject) {
          dispatch(setEditingProject(selectedProject));
        }
        handleMenuClose();
      };
    
  const handleDeleteProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    dispatch(openDeleteModal(true));
  };

    return { projects: filteredProjects,loading,anchorEl,handleEditProject, handleMenuOpen,handleMenuClose,error,selectedProject,setSelectedProject,dispatch,axiosInstance, currentPageData, totalPages, currentPage, rowsPerPage ,isDeleteModalOpen,handleDeleteProject ,selectedProjectId,setSelectedProjectId,handleEditClient};
}

export default useProjectManagementTable;