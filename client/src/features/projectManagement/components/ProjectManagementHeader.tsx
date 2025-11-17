// import React from 'react'
import styles from "../ProjectManagement.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import { useDispatch } from "react-redux";
import { NavLink } from "react-router-dom";
import { resetProject } from "../../../redux/createNewProjectSlice";
import { Plus } from "lucide-react";

const ProjectManagementHeader = () => {
  const dispatch = useDispatch();

  return (
    <div className={styles.headerContainer}>
      <div className={styles.headerText}>Project overview</div>

      {/* PrimaryButton */}
      <div className={styles.buttonContainer}>
        <NavLink to="/landing/createNewProject" className={styles.navlink}>
          <PrimaryButton className={styles.primaryButton}
            onClick={() => {
              dispatch(resetProject());
            }}
          >
            <div className={styles.plusAdd}><Plus className={styles.plus}/> Create New Project</div>

            </PrimaryButton>
        </NavLink>
      </div>
    </div>
  );
};

export default ProjectManagementHeader;
