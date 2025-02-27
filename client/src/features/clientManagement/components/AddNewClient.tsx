import React, { useState } from 'react'
import {
    Dialog,
    DialogActions,
    DialogContent,
    TextField,
    Typography,
    IconButton,
} from "@mui/material";
import styles from './AddNewClient.module.css'
import SelectDropdown from "../../../common/ui/SelectDropdown";
import CloseIcon from "@mui/icons-material/Close";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import useClientManagement from '../useClientManagement';
import { addClient } from '../../../redux/clientManagementSlice';
import { closeAddNewClientModal } from '../../../redux/AddNewClientSlice';

const AddNewClient = () => {
    const dispatch = useDispatch();
    const open = useSelector((state: RootState) => state.clientmodal.isAddClientModalOpen);
    const { handleAddNewClientClose } = useClientManagement();

    const [clientName, setClientName] = useState('');
    const [clientEmail, setClientEmail] = useState('');
    const [clientRole, setClientRole] = useState('');
    const [clientStatus, setClientStatus] = useState('');
    const [clientDescription, setClientDescription] = useState('');

    const handleCreateClient = () => {
        if (!clientName || !clientEmail || !clientRole || !clientStatus) {
            alert('Please fill in all required fields.');
            return;
        }

        const clientData = {
            id: Date.now(),
            clientName,
            clientEmail,
            clientRole,
            clientDateJoined: new Date().toLocaleDateString(),
            clientLastLogin: new Date().toLocaleDateString(),
            clientStatus,
            clientDescription,
            clientPhone: '',
            clientAddress: '',
        };

        dispatch(addClient(clientData));
        console.log("Client data", clientData);
        dispatch(closeAddNewClientModal());
        
        handleAddNewClientClose();

        // Reset form fields
        setClientName('');
        setClientEmail('');
        setClientRole('');
        setClientStatus('');
        setClientDescription('');
    };

    return (
        <div className={styles.mainContainer}>
            <Dialog
                open={open} // Controlled by the parent
                fullWidth
                maxWidth="md"
                sx={{
                    "& .MuiDialog-paper": {
                        borderRadius: "20px",
                    },
                }}
            >
                <IconButton
                    aria-label="close"
                    onClick={() => dispatch(closeAddNewClientModal())}
                    sx={{ position: "absolute", right: 8, top: 8 }}
                >
                    <CloseIcon />
                </IconButton>
                <DialogContent dividers sx={{ padding: 5 }}>
                    <Typography variant="subtitle1" gutterBottom>
                        1. Client Name <span style={{ color: "red" }}>*</span>
                    </Typography>
                    <TextField
                        fullWidth
                        placeholder="Write Name Here..."
                        margin="dense"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        sx={{ borderRadius: "8px" }}
                    />

                    <Typography sx={{ marginTop: 2, mb: 2 }}>
                        2. User Email <span style={{ color: "red" }}>*</span>
                    </Typography>
                    <TextField
                        fullWidth
                        placeholder="Write Email Here..."
                        margin="dense"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        sx={{ borderRadius: "8px" }}
                    />

                    <Typography sx={{ marginTop: 2, mb: 2 }}>
                        3. Select categories from each{" "}
                        <span style={{ color: "red" }}>*</span>
                    </Typography>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "20px" }}>
                        
                        {/* SelectDropdown components */}
                        <SelectDropdown
                            options={["Admin", "User", "Manager"]}
                            title="Client Role"
                            value={clientRole}
                            onChange={(e) => setClientRole(e.target.value)}
                            sx={{ borderRadius: "8px" }}
                        />
                        <SelectDropdown
                            options={["Active", "Inactive"]}
                            title="Status"
                            value={clientStatus}
                            onChange={(e) => setClientStatus(e.target.value)}
                            sx={{ borderRadius: "8px" }}
                        />
                        {/* Add more SelectDropdown components as necessary */}
                    </div>

                    <Typography variant="subtitle1" gutterBottom sx={{ marginTop: 2 }}>
                        4. More about client?
                    </Typography>
                    <TextField
                        fullWidth
                        placeholder="Write Description Here..."
                        multiline
                        rows={3}
                        margin="dense"
                        value={clientDescription}
                        onChange={(e) => setClientDescription(e.target.value)}
                        sx={{ borderRadius: "8px", mb: 2 }}
                    />
                    <PrimaryButton
                        className={styles.modalCreateClientbutton}
                        onClick={handleCreateClient} 
                    >
                        Create
                    </PrimaryButton>
                </DialogContent>
            </Dialog>
        </div>
    );
}

export default AddNewClient;
