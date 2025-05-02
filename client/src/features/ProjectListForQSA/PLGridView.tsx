import React from "react";
import styles from "./styles/PLHeader.module.css";
import ProjectCard from "./components/ProjectCard";
import { useSelector } from "react-redux";
import { Project, selectFilteredProjects } from "../../redux/projectManagementSlice";

const PLGridView: React.FC = () => {
  const Projects = useSelector(
    selectFilteredProjects
  );
  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {Projects.map((Project: Project) => (
          <ProjectCard key={Project._id} project={Project} />
        ))}
      </div>
    </div>
  );
};

export default PLGridView;
