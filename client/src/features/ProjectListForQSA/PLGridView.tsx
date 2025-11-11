import React, { useEffect } from "react";
import styles from "./styles/PLHeader.module.css";
import ProjectCard from "./components/ProjectCard";
import { useDispatch, useSelector } from "react-redux";

import { RootState, useAppSelector, AppDispatch } from "../../redux/store";
import useAxios from "../../api/useAxios";
import Pagination from "../../common/ui/Pagination"; 
import {
  fetchProjectById,
  Project,
  selectPaginationState,
  setCurrentPage,
} from "../../redux/projectManagementSlice";

const PLGridView: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();
  const projects = useSelector(
    (state: RootState) => state.projectManagement.projects
  );
   const { totalPages, totalCount, currentPage } = useSelector(
      selectPaginationState
    );
  
  const loginUser = useSelector((state: RootState) => state.login.user);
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

  useEffect(() => {
    dispatch(
      fetchProjectById({
        axiosInstance,
        userId: loginUser?.id as string,
        role: loginUser?.roles as string[],
        page: currentPage as number,
        limit: 5,
        ongoingProjects,
        projectStatus,
        search,
      })
    );
  }, [
    dispatch,
    axiosInstance,
    currentPage,
    loginUser?.id,
    loginUser?.roles,
    ongoingProjects,
    projectStatus,
    search,
  ]);

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {projects.map((Project: Project) => (
          <ProjectCard key={Project._id} project={Project} />
        ))}
      </div>
      <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={5}
              totalItems={totalCount}
              onPageChange={handlePageChange}
            />
    </div>
  );
};

export default PLGridView;
