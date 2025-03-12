import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { closeAddNewProjectModal, openAddNewProjectModal } from '../../redux/AddNewProjectSlice';
import { setViewMode } from '../../redux/projectManagementSlice';

const useProjectManagement = () => {
    const dispatch = useDispatch();
    const viewMode = useSelector((state: RootState) => state.projectManagement.viewMode);
    const projects = useSelector((state: RootState) => state.projectManagement.projects);

    const [open, setOpen] = useState(false);

    const handleNewProject = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleAddNewProjectClick = () => {
        dispatch(openAddNewProjectModal());
    };

    const handleAddNewProjectClose = () => {
        dispatch(closeAddNewProjectModal());
    };

    const handleViewChange = (
        event: React.MouseEvent<HTMLElement>,
        newViewMode: "list" | "grid" | null
    ) => {
        if (newViewMode) {
            dispatch(setViewMode(newViewMode));
        }
    };

  return {
    handleNewProject,
    handleClose,
    open,
    handleViewChange,
    viewMode,
    handleAddNewProjectClick,
    handleAddNewProjectClose,
    projects,
  }
}

export default useProjectManagement;
