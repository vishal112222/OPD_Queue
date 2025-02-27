import * as React from 'react';
import Box from '@mui/material/Box';
import styles from './DeleteClientModal.module.css';
import CloseIcon from '@mui/icons-material/Close';
import { Modal } from '@mui/material';
import PrimaryButton from '../../../common/ui/PrimaryButton';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';

interface DeleteClientModalProps {
    open: boolean;
    onClose: () => void;
    clientId: number;
    onDelete: (clientId: number) => void;
}

function DeleteClientModal({ open, onClose, clientId, onDelete }: DeleteClientModalProps) {
    // const handleDelete = () => {
    //     if (clientId !== null) {
    //       onDelete(clientId); // Pass clientId to onDelete when Delete is clicked
    //     }
    //   };
    console.log("Client ID", clientId);
    return (
        <div>
            <Modal
                open={open}
                onClose={onClose}
                aria-labelledby="parent-modal-title"
                aria-describedby="parent-modal-description"
            >
                <Box sx={{ ...styles, width: 400 }} className={styles.modalContainer}>
                    <p className={styles.closeButton} onClick={onClose}>
                        <CloseIcon />
                    </p>
                    <p className={styles.modalDescription}>
                        Are you sure you want to delete this client?
                    </p>
                    <div className={styles.modalButtonContainer}>
                        <button onClick={onClose} className={styles.cancelButton}>
                            Cancel
                        </button>
                        <PrimaryButton className={styles.deleteButton} onClick={onDelete}>
                            Delete
                        </PrimaryButton>
                    </div>
                </Box>
            </Modal>
        </div>
    );
}

export default DeleteClientModal;
