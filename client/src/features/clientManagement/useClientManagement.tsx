import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { closeAddNewClientModal, openAddNewClientModal } from '../../redux/AddNewClientSlice';
import { setViewMode } from '../../redux/clientManagementSlice';

const useClientManagement = () => {
    const dispatch = useDispatch();
    const viewMode = useSelector((state: RootState) => state.clientManagement.viewMode);
    const clients = useSelector((state: RootState) => state.clientManagement.clients);

    const [open, setOpen] = useState(false);
    
    const handleNewClient = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleAddNewClientClick = () => {
        dispatch(openAddNewClientModal());
    };

    const handleAddNewClientClose = () => {
        dispatch(closeAddNewClientModal());
    };

    const handleViewChange = (
        // event: React.MouseEvent<HTMLElement>,
        newViewMode: "list" | "grid" | null
    ) => {
        if (newViewMode) {
            dispatch(setViewMode(newViewMode));
        }
    };

    

  return {
    handleNewClient,
    handleClose,
    open,
    handleViewChange,
    viewMode,
    handleAddNewClientClick,
    handleAddNewClientClose,
    clients,
  }
}

export default useClientManagement
