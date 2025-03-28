import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../../redux/store';
import { deleteProject, setEditingProject, fetchProjects } from '../../../redux/projectManagementSlice';
import { openEditProjectModal } from '../../../redux/EditProjectSlice';
import { closeDeleteModal, openDeleteModal } from '../../../redux/DeleteProjectModalSlice';
import { Box, Card, CardActions, Grid, IconButton, Menu, MenuItem, Typography, CircularProgress, Divider } from '@mui/material';
import DeleteProjectModal from './DeleteProjectModal';
import { Edit, Delete, AccountBalance, MoreHoriz } from "@mui/icons-material";
import useAxios from "../../../api/useAxios";
import styles from './ProjectManagementGridView.module.css';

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
        <Grid container spacing={2} sx={{ mt: 2 }} className={styles.gridContainer}>
            {filteredProjects.map((project: Project) => (
                <Grid item xs={12} sm={6} md={3} key={project.projectId}>
                    <Card className={styles.gridCard}>
                        <div className={styles.cardHeaderContainer}>
                            <div className={styles.cardContentContainer} >
                                <AccountBalance/>
                                <Typography variant="h2">
                                    {project.name}
                                </Typography>
                            </div>
                            
                        <Divider />
                            <Box className={styles.data}>
                            <Typography variant="body2">
                                QSA: {new Date(project.startDate).toLocaleDateString()}
                            </Typography>
                            </Box>
                            <Box className={styles.data}>
                            <Typography variant="body2" >
                                AE POC: {new Date(project.endDate).toLocaleDateString()}
                            </Typography>
                            </Box>
                            <Box className={styles.data}>
                            <Typography variant="body2">
                                Last Updated: {new Date(project.endDate).toLocaleDateString()}
                            </Typography>
                            </Box>
                        </div>
                        <Divider />
                        <CardActions className={styles.cardActions} >
                        <div className={project.status === "Active" ? styles.activeStatusGrid : styles.inactiveStatusGrid}>
            {project.status === "Active" ? "Active" : "Inactive"}
          </div>
                            <IconButton onClick={(event) => handleMenuOpen(event, project)}>
                                <MoreHoriz />
                            </IconButton>
                        </CardActions>
                    </Card>
                </Grid>
            ))}

            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem onClick={handleEditProject}>
                    <Edit fontSize="small" className={styles.menuIcon} /> Edit
                </MenuItem>
                <MenuItem onClick={() => selectedProject && handleDeleteProject(selectedProject.projectId)}>
                    <Delete fontSize="small" className={styles.deleteIcon} /> Delete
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
