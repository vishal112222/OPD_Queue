import React from "react";
import Pagination from "../../common/ui/Pagination";
import styles from "./styles/PLHeader.module.css";
import { usePLView } from "./hooks/usePLView";
import ProjectCard from "./components/ProjectCard"; 


interface Project {
  id: string;
  company: string;
  status: string;
  assignedDate: string;
  startDate?: string;
  pmo: string;
  aePoc?: string;
}

const PLGridView: React.FC = () => {
  const { paginatedData, currentPage, totalPages, totalItems, setCurrentPage } = usePLView(10); 

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {paginatedData.map((project: Project) => (
          <ProjectCard key={project.id} project={project} />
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
