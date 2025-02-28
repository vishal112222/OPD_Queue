import { Box, Card, CardActions, CardContent, Grid, IconButton, Menu, MenuItem, Switch, Typography } from '@mui/material'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import { MoreVert as MoreVertIcon, Edit, Delete } from "@mui/icons-material";
import { deleteClient, setEditingClient } from '../../../redux/clientManagementSlice';
import { openEditClientModal } from '../../../redux/EditClientSlice';
import DeleteClientModal from './DeleteClientModal';
import { closeDeleteModal, openDeleteModal } from '../../../redux/DeleteClientModalSlice'


const ClientManagementGridView = () => {
    const dispatch = useDispatch();
    const rows = useSelector((state: RootState) => state.clientManagement.clients);
    const { search, clientRole, clientStatus } = useSelector((state: RootState) => state.clientManagement);
    const isDeleteModalOpen = useSelector((state: RootState) => state.clientDeleteModal.isDeleteModalOpen);

    const filteredRows = rows.filter((row) => {
        return (
            row.clientName.toLowerCase().includes(search.toLowerCase()) &&
            (clientRole ? row.clientRole === clientRole : true) &&
            (clientStatus ? row.clientStatus === clientStatus : true)
        );
    });

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedClient, setSelectedClient] = useState<any | null>(null);
    // const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [selectedClientId, setSelectedClientId] = useState<number | null>(null);

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, client: any) => {
        setAnchorEl(event.currentTarget);
        setSelectedClient(client)
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedClient(null);
    };

    // Handle edit action
    const handleEditClient = () => {
        if (selectedClient) {
            dispatch(setEditingClient(selectedClient));
            dispatch(openEditClientModal());
            console.log("Client Edit clicked Grid View");
        }
        handleMenuClose();
    };

    const handleDeleteClient = (clientId: number) => {
        setSelectedClientId(clientId);
        dispatch(openDeleteModal());
        handleMenuClose();
    };

    // const handleConfirmDelete = () => {
    //     if (selectedClientId) {
    //         dispatch(deleteClient(selectedClientId));
    //         dispatch(closeDeleteModal());
    //     }
    // };

    // const handleCancelDelete = () => {
    //     dispatch(closeDeleteModal());
    // };

    return (
        <Grid container spacing={2} sx={{ mt: 2 }}>
            {filteredRows.map((row) => (
                <Grid item xs={12} sm={6} md={3} key={row.id}>
                    <Card sx={{ borderRadius: "8px", boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)", backgroundColor: "#fff", height: "100%" }}>
                        <CardContent>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 3, mb: 2 }}>
                                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1, fontSize: "1rem" }}>
                                    {row.clientName}
                                </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ display: "inline", backgroundColor: "#e0f7ff", color: "#007bff", borderRadius: "16px", padding: "2px 8px", fontSize: "0.75rem" }}>
                                {row.clientRole}
                            </Typography>
                            <Typography variant="body2" sx={{ mt: 2 }}>
                                Published: {row.clientDateJoined}
                            </Typography>
                            <Typography variant="body2">
                                Last modified: {row.clientLastLogin}
                            </Typography>
                        </CardContent>
                        <CardActions sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Switch checked={row.clientStatus === "Active"} sx={{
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
                <MenuItem onClick={handleEditClient}>
                    <Edit fontSize="small" sx={{ mr: 1 }} /> Edit
                </MenuItem>
                <MenuItem onClick={() => handleDeleteClient(selectedClient?.id)}>
                    <Delete fontSize="small" sx={{ mr: 1, color: "red" }} /> Delete
                </MenuItem>
            </Menu>

            {/* Delete Modal Component */}
            <DeleteClientModal
                open={isDeleteModalOpen}
                onClose={() => dispatch(closeDeleteModal())}
                clientId={selectedClientId}
                onDelete={() => {
                    dispatch(deleteClient(selectedClientId));
                    dispatch(closeDeleteModal());
                }}
            />
        </Grid>
    );
};

export default ClientManagementGridView