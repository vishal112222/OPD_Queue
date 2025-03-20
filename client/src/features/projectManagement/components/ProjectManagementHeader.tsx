// import React from 'react'
import styles from '../ProjectManagement.module.css'
import PrimaryButton from '../../../common/ui/PrimaryButton'
import SearchBar from '../../../common/ui/SearchBar'
import AddNewProject from './AddNewProject'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../../redux/store'
import useProjectManagement from '../useProjectManagement'
import EditProject from './EditProject'
import { setSearchFilter } from '../../../redux/projectManagementSlice'

const ProjectManagementHeader = () => {
    const dispatch = useDispatch();
    const search = useSelector((state: RootState) => state.projectManagement.search);
    const { handleAddNewProjectClick } = useProjectManagement();
  return (
    <div className={styles.headerContainer}>
            <div className={styles.headerText}>
                Project Management
            </div>

            {/* PrimaryButton */}
            <div className={styles.buttonContainer}>
                <PrimaryButton
                    className={styles.primaryButton}
                    onClick={handleAddNewProjectClick} // Open the modal when clicked
                >
                    + Add New Project
                </PrimaryButton>

                {/* SearchBar */}
                <div className={styles.searchBar}>
                    <SearchBar className={styles.searchBar} 
                        value={search}
                        onChange={(e) => dispatch(setSearchFilter(e.target.value))}
                    />
                </div>
            </div>

            {/* AddNewProject modal */}
            <AddNewProject />
            {/* <EditProject />  */}
            <EditProject />
            {/* Add the modal */}
        </div>
  )
}

export default ProjectManagementHeader
