import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState, useAppSelector } from "../../../redux/store";
import useAxios from "../../../api/useAxios";
import { Project, selectPaginationState, setCurrentPage } from "../../../redux/projectManagementSlice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setSelectedProject } from "../../../redux/projectViewSlice";


const useQSAProject = () => {
  const navigate = useNavigate();

 const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();
   const projects = useSelector(
    (state: RootState) => state.projectManagement.projects
  );
   const { totalPages, totalCount, currentPage } = useSelector(
      selectPaginationState
    );
  const loginUser = useSelector((state: RootState) => state.login.user)
  
  const [selectedRows, setSelectedRows] = useState<string[]>([]);;
  const { projectStatus, ongoingProjects, search, } = useAppSelector(
    (state: RootState) => state.projectManagement
  );
     const handlePageChange = (newPage: number) => {
        const validPage = Math.max(1, Math.min(newPage, totalPages));
        console.log("validPage", currentPage, newPage);
        if (validPage !== currentPage) {
          dispatch(setCurrentPage(validPage));
        }
      };
  const handleStartAudit = (project:Project) => {
    dispatch(setSelectedProject(project)); 
    navigate("/landing/ProjectView"); 
  };

  return {dispatch,axiosInstance, projects,handleStartAudit, navigate, totalPages, totalCount, currentPage, loginUser, projectStatus, ongoingProjects, search, handlePageChange, selectedRows, setSelectedRows};
}

export default useQSAProject