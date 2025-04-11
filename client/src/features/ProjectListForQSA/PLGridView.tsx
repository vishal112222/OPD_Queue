import React from "react";
import Pagination from "../../common/ui/Pagination";
import styles from "./styles/PLHeader.module.css";
import { usePLView } from "./hooks/usePLView";
import ProjectCard from "./components/ProjectCard";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { Project } from "../../redux/projectManagementSlice";

const PLGridView: React.FC = () => {
  const { currentPage, totalPages, totalItems, setCurrentPage } = usePLView(10);
  const Projects = useSelector(
    (state: RootState) => state.projectManagement.projects
  );
  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {Projects.map((Project: Project) => (
          <ProjectCard key={Project._id} project={Project} />
        ))}
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={12}
        totalItems={totalItems}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default PLGridView;
