// import React from 'react'
import styles from '../ProjectManagement.module.css'
import PrimaryButton from '../../../common/ui/PrimaryButton'
import SearchBar from '../../../common/ui/SearchBar'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../../redux/store'
import { setSearchFilter } from '../../../redux/projectManagementSlice'
import { NavLink } from 'react-router-dom'
import { resetProject } from '../../../redux/createNewProjectSlice'

const ProjectManagementHeader = () => {
    const dispatch = useDispatch();
    const search = useSelector((state: RootState) => state.projectManagement.search);
  return (
    <div className={styles.headerContainer}>
            <div className={styles.headerText}>
                Project Management
            </div>

            {/* PrimaryButton */}
            <div className={styles.buttonContainer}>
                <NavLink to='/landing/createNewProject' className={styles.navlink}>
                <PrimaryButton
                    children={"+ Create New Project"}
                    onClick={() => {
                        dispatch(resetProject());
                    }
                    }
                />
                    </NavLink>

                {/* SearchBar */}
                <div className={styles.searchBar}>
                    <SearchBar className={styles.searchBar} 
                        value={search}
                        onChange={(e) => dispatch(setSearchFilter(e.target.value))}
                    />
                </div>
            </div>
        </div>
  )
}

export default ProjectManagementHeader
