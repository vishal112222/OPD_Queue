import { Box, Modal } from '@mui/material';
import React from 'react'
import styles from './DeleteProjectModal.module.css';
import CloseIcon from '@mui/icons-material/Close';
import PrimaryButton from '../../../common/ui/PrimaryButton';

interface DeleteProjectModalProps {
    open: boolean;
    onClose: () => void;
    projectId: number;
    onDelete: (projectId: number) => void;
}

const DeleteProjectModal = ({ open, onClose, projectId, onDelete }: DeleteProjectModalProps) => {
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
    )
}

export default DeleteProjectModal
