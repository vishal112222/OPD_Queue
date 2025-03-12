import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import { deleteProject, setEditingProject } from '../../../redux/projectManagementSlice';
import { openEditProjectModal } from '../../../redux/EditProjectSlice';
import { closeDeleteModal, openDeleteModal } from '../../../redux/DeleteProjectModalSlice';
import { Box, Card, CardActions, CardContent, Grid, IconButton, Menu, MenuItem, Switch, Typography } from '@mui/material';
import DeleteProjectModal from './DeleteProjectModal';
import { MoreVert as MoreVertIcon, Edit, Delete } from "@mui/icons-material";

const ProjectManagementGridView = () => {
    const dispatch = useDispatch();
    const rows = useSelector((state: RootState) => state.projectManagement.projects);
    const { search, projectStatus, projectPriority } = useSelector((state: RootState) => state.projectManagement);
    const isDeleteModalOpen = useSelector((state: RootState) => state.projectDeleteModal.isDeleteModalOpen);

    const filteredProjects = rows.filter((row) => {
        return (
            row.projectName.toLowerCase().includes(search.toLowerCase()) &&
            (projectStatus ? row.projectStatus === projectStatus : true) &&
            (projectPriority ? row.projectPriority === projectPriority : true)
        );
    });

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedProject, setSelectedProject] = useState<any | null>(null);
    const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, project: any) => {
        setAnchorEl(event.currentTarget);
        setSelectedProject(project)
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedProject(null);
    };

    // Handle edit action
    const handleEditProject = () => {
        if (selectedProject) {
            dispatch(setEditingProject(selectedProject));
            dispatch(openEditProjectModal());
            console.log("Project Edit clicked Grid View");
        }
        handleMenuClose();
    };

    const handleDeleteProject = (projectId: number) => {
        setSelectedProjectId(projectId);
        dispatch(openDeleteModal());
        handleMenuClose();
    };

    const handleConfirmDelete = () => {
        if (selectedProjectId) {
            dispatch(deleteProject(selectedProjectId));
        }
        handleMenuClose();
    };

    const handleCancelDelete = () => {
        dispatch(closeDeleteModal());
    }

    return (
        <Grid container spacing={2} sx={{ mt: 2 }}>
            {filteredProjects.map((row) => (
                <Grid item xs={12} sm={6} md={3} key={row.id}>
                    <Card sx={{ borderRadius: "8px", boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)", backgroundColor: "#fff", height: "100%" }}>
                        <CardContent>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 3, mb: 2 }}>
                                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1, fontSize: "1rem" }}>
                                    {row.projectName}
                                </Typography>

                                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1, fontSize: "1rem" }}>
                                    {row.projectClient}
                                </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ display: "inline", backgroundColor: "#e0f7ff", color: "#007bff", borderRadius: "16px", padding: "2px 8px", fontSize: "0.75rem" }}>
                                {row.projectPriority}
                            </Typography>
                            <Typography variant="body2" sx={{ mt: 2 }}>
                                Published: {row.projectCreatedAt}
                            </Typography>
                            <Typography variant="body2">
                                Due Date: {row.projectDueDate}
                            </Typography>
                        </CardContent>
                        <CardActions sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Switch checked={row.projectStatus === "Active"} sx={{
                                "& .MuiSwitch-switchBase.Mui-checked": { color: "green" },
                                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { backgroundColor: "green" },
                            }} />
                            <IconButton onClick={(event) => handleMenuOpen(event, row)}>
                                <MoreVertIcon />
                            </IconButton>
                        </CardActions>
                    </Card>
                </Grid>
            ))}

            {/* Menu for Actions */}
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem onClick={handleEditProject}>
                    <Edit fontSize="small" sx={{ mr: 1 }} /> Edit
                </MenuItem>
                <MenuItem onClick={() => handleDeleteProject(selectedProject?.id)}>
                    <Delete fontSize="small" sx={{ mr: 1, color: "red" }} /> Delete
                </MenuItem>
            </Menu>

            {/* Delete Modal Component */}
            <DeleteProjectModal
                open={isDeleteModalOpen}
                onClose={() => dispatch(closeDeleteModal())}
                projectId={selectedProjectId}
                onDelete={() => {
                    dispatch(deleteProject(selectedProjectId));
                    dispatch(closeDeleteModal());
                }}
            />
        </Grid>
    )
};

export default ProjectManagementGridView;
