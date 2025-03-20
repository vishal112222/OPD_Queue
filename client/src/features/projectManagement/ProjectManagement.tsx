// import React from 'react';
import styles from './ProjectManagement.module.css';
import useProjectManagement from './useProjectManagement';
import ProjectManagementHeader from './components/ProjectManagementHeader';
import ProjectFilter from './components/ProjectFilter';
import ProjectManagementListView from './components/ProjectManagementListView';
import ProjectManagementGridView from './components/ProjectManagementGridView';

const ProjectManagement = () => {
    const { viewMode } = useProjectManagement();
    return (
        // <div className={styles.mainContainer}>
        <div className={styles.mainContainer}>
            <ProjectManagementHeader />
            <div className={styles.bodyContainer}>
                <ProjectFilter />

                <div className={styles.scrollableArea}>
                    <div className={styles.gridContainer}></div>
                    {viewMode === 'list' ? (
                        <ProjectManagementListView />
                    ) : (
                        <ProjectManagementGridView />
                    )}
                </div>

            </div>
        </div>
    )
}
export default ProjectManagement;
