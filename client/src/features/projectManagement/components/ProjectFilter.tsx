import React from 'react'
import { Stack, Button, Box, ToggleButtonGroup, ToggleButton } from '@mui/material';
import SelectDropdown from '../../../common/ui/SelectDropdown';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import ListIcon from "@mui/icons-material/List";
import AppsIcon from "@mui/icons-material/Apps";
import { resetProjectFilters, setProjectPriorityFilter, setProjectStatusFilter, setViewMode } from '../../../redux/projectManagementSlice';

const ProjectFilter = () => {
    const dispatch = useDispatch();
    const { projectPriority, projectStatus } = useSelector((state: RootState) => state.projectManagement);
    const viewMode = useSelector((state: RootState) => state.projectManagement.viewMode);
    return (
        <Stack
            direction="row"
            spacing={2}
            sx={{ mt: 5, alignItems: "center", justifyContent: "space-between" }}
        >
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <SelectDropdown
                    value={projectPriority}
                    onChange={(e) => dispatch(setProjectPriorityFilter(e.target.value))}
                    options={["High", "Medium", "Low"]}
                    title="Project Priority"
                />

                {/* Status Filter */}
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
                    sx={{
                        border: "none",
                        fontSize: "13px",
                        color: "black",
                        borderRadius: "50px",
                    }}
                >
                    Clear all
                </Button>
            </Stack>

            <Box>
                <ToggleButtonGroup
                    value={viewMode}
                    exclusive
                    onChange={(event, newView) => {
                        if (newView !== null) {
                            console.log("View Mode Changed to: ", newView);
                            dispatch(setViewMode(newView));
                        }
                    }}
                    aria-label="View Mode Toggle"
                    sx={{
                        borderRadius: "24px",
                        backgroundColor: "#f5f5f5",
                        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
                        height: "40px",
                    }}
                >
                    {/* List View Button */}
                    <ToggleButton
                        value="list"
                        aria-label="List View"
                        sx={{
                            textTransform: "none",
                            borderRadius: "24px 0 0 24px",
                            backgroundColor: viewMode === "list" ? "#d32f2f" : "#ffffff",
                            color: viewMode === "list" ? "#fff" : "#000",
                            "&:hover": {
                                backgroundColor: "#c62828",
                                color: "#fff",
                            },
                        }}
                    >
                        <ListIcon />
                        List
                    </ToggleButton>

                    {/* Grid View Button */}
                    <ToggleButton
                        value="grid"
                        aria-label="Grid View"
                        sx={{
                            textTransform: "none",
                            borderRadius: "0 24px 24px 0",
                            backgroundColor: viewMode === "grid" ? "#d32f2f" : "#ffffff",
                            color: viewMode === "grid" ? "#fff" : "#000",
                            "&:hover": {
                                backgroundColor: "#c62828",
                                color: "#fff",
                            },
                        }}
                    >
                        <AppsIcon />
                        Grid
                    </ToggleButton>
                </ToggleButtonGroup>
            </Box>
        </Stack>
    )
}

export default ProjectFilter
