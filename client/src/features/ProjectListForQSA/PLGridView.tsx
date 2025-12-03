import React, { useEffect } from "react";
import styles from "./styles/PLHeader.module.css";
import ProjectCard from "./components/ProjectCard";
import Pagination from "../../common/ui/Pagination"; 
import {
  fetchProjectById,
  Project,
} from "../../redux/projectManagementSlice";
import useQSAProject from "./hooks/useQSAProject";

const PLGridView: React.FC = () => {
 const {dispatch,axiosInstance, projects, totalPages, totalCount, currentPage, loginUser, projectStatus, ongoingProjects, search, handlePageChange} = useQSAProject();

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
