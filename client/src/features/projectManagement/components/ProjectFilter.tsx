// import React from 'react'
import { Stack, Button, Box, ToggleButtonGroup, ToggleButton } from '@mui/material';
import SelectDropdown from '../../../common/ui/SelectDropdown';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import ListIcon from "@mui/icons-material/List";
import AppsIcon from "@mui/icons-material/Apps";
import { resetProjectFilters, setProjectStatusFilter, setViewMode } from '../../../redux/projectManagementSlice';
import styles from './ProjectFilter.module.css';

const ProjectFilter = () => {
    const dispatch = useDispatch();
    const { projectStatus } = useSelector((state: RootState) => state.projectManagement);
    const viewMode = useSelector((state: RootState) => state.projectManagement.viewMode);
    return (
        <Stack
            direction="row"
            spacing={2}
            className={styles.filterContainer}
        >
            <Stack direction="row" spacing={2} className={styles.filterOptions} >
                <SelectDropdown
                    value={projectStatus}
                    onChange={(e) => dispatch(setProjectStatusFilter(e.target.value))}
                    options={["Active", "Inactive"]}
                    title="Status"
                />

                {/* Clear Filters Button */}
                <Button
                    variant="outlined"
                    onClick={() => dispatch(resetProjectFilters())}
                    className={styles.clearButton}
                >
                 X Clear all
                </Button>
            </Stack>

            <Box>
                <ToggleButtonGroup
                    value={viewMode}
                    exclusive
                    onChange={(event, newView) => {
                        if (newView !== null) {
                            console.log("View Mode Changed to: ", newView,event);
                            dispatch(setViewMode(newView));
                        }
                    }}
                    aria-label="View Mode Toggle"
                    className={styles.toggleGroup}
                >
                    {/* List View Button */}
                    <ToggleButton
                        value="list"
                        aria-label="List View"
                        className={`${styles.toggleButton} ${viewMode === "list" ? styles.active : ''}`}
                        
                    >
                        <ListIcon className={`${styles.toggleIcon} ${viewMode === "list" ? styles.activeIcon : ''}`}/>
                    </ToggleButton>

                    {/* Grid View Button */}
                    <ToggleButton
                        value="grid"
                        aria-label="Grid View"
                        className={`${styles.toggleButton} ${viewMode === "grid" ? styles.active : ''}`}
                    >
                        <AppsIcon  className={`${styles.toggleIcon} ${viewMode === "grid" ? styles.activeIcon : ''}`}/>
                    </ToggleButton>
                </ToggleButtonGroup>
            </Box>
        </Stack>
    )
}

export default ProjectFilter
