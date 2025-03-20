import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../../redux/store';
import { deleteProject, setEditingProject, fetchProjects } from '../../../redux/projectManagementSlice';
import { openEditProjectModal } from '../../../redux/EditProjectSlice';
import { closeDeleteModal, openDeleteModal } from '../../../redux/DeleteProjectModalSlice';
import { Box, Card, CardActions, CardContent, Grid, IconButton, Menu, MenuItem, Switch, Typography, CircularProgress } from '@mui/material';
import DeleteProjectModal from './DeleteProjectModal';
import { MoreVert as MoreVertIcon, Edit, Delete } from "@mui/icons-material";
import useAxios from "../../../api/useAxios";

interface Project {
    projectId: number;
    name: string;
    description: string;
    startDate: string;
    endDate: string;
    assignedUsers: string[];
    createdBy: string;
    status?: string;
}

const ProjectManagementGridView = () => {
    const dispatch = useDispatch<AppDispatch>();
    const axiosInstance = useAxios();
    const projects = useSelector((state: RootState) => state.projectManagement.projects);
    const { search } = useSelector((state: RootState) => state.projectManagement);
    const isDeleteModalOpen = useSelector((state: RootState) => state.projectDeleteModal.isDeleteModalOpen);
    const loading = useSelector((state: RootState) => state.projectManagement.loading);
    const error = useSelector((state: RootState) => state.projectManagement.error);

    useEffect(() => {
        dispatch(fetchProjects(axiosInstance));
    }, [dispatch, axiosInstance]);

    const filteredProjects = projects.filter((project: Project) => {
        return project.name.toLowerCase().includes(search.toLowerCase());
    });

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, project: Project) => {
        setAnchorEl(event.currentTarget);
        setSelectedProject(project)
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedProject(null);
    };

    const handleEditProject = () => {
        if (selectedProject) {
            dispatch(setEditingProject(selectedProject));
            dispatch(openEditProjectModal());
        }
        handleMenuClose();
    };

    const handleDeleteProject = (projectId: number) => {
        setSelectedProjectId(projectId);
        dispatch(openDeleteModal(true));
        handleMenuClose();
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
                <Typography color="error">{error}</Typography>
            </Box>
        );
    }

    return (
        <Grid container spacing={2} sx={{ mt: 2 }}>
            {filteredProjects.map((project: Project) => (
                <Grid item xs={12} sm={6} md={3} key={project.projectId}>
                    <Card sx={{ borderRadius: "8px", boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)", backgroundColor: "#fff", height: "100%" }}>
                        <CardContent>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 3, mb: 2 }}>
                                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1, fontSize: "1rem" }}>
                                    {project.name}
                                </Typography>
                                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1, fontSize: "1rem" }}>
                                    {project.createdBy}
                                </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ display: "inline", backgroundColor: "#e0f7ff", color: "#007bff", borderRadius: "16px", padding: "2px 8px", fontSize: "0.75rem" }}>
                                {project.status}
                            </Typography>
                            <Typography variant="body2" sx={{ mt: 2 }}>
                                Start Date: {new Date(project.startDate).toLocaleDateString()}
                            </Typography>
                            <Typography variant="body2">
                                End Date: {new Date(project.endDate).toLocaleDateString()}
                            </Typography>
                        </CardContent>
                        <CardActions sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Switch checked={project.status === "Active"} sx={{
                                "& .MuiSwitch-switchBase.Mui-checked": { color: "green" },
                                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { backgroundColor: "green" },
                            }} />
                            <IconButton onClick={(event) => handleMenuOpen(event, project)}>
                                <MoreVertIcon />
                            </IconButton>
                        </CardActions>
                    </Card>
                </Grid>
            ))}

            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem onClick={handleEditProject}>
                    <Edit fontSize="small" sx={{ mr: 1 }} /> Edit
                </MenuItem>
                <MenuItem onClick={() => selectedProject && handleDeleteProject(selectedProject.projectId)}>
                    <Delete fontSize="small" sx={{ mr: 1, color: "red" }} /> Delete
                </MenuItem>
            </Menu>

            <DeleteProjectModal
                open={isDeleteModalOpen}
                onClose={() => dispatch(closeDeleteModal())}
                projectId={selectedProjectId ?? 0}
                onDelete={() => {
                    if (selectedProjectId) {
                        dispatch(deleteProject(selectedProjectId));
                        dispatch(closeDeleteModal());
                    }
                }}
            />
        </Grid>
    )
};

export default ProjectManagementGridView;
