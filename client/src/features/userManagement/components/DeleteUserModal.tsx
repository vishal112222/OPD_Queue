import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import styles from './DeleteUserModel.module.css';
import CloseIcon from '@mui/icons-material/Close';
import { Modal } from '@mui/material';
import useUserManagement from '../useUserManagement';
import PrimaryButton from '../../../common/ui/PrimaryButton';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';

interface DeleteUserModalProps {
    open: boolean;
    onClose: () => void;
    userId: number | null;
    onDelete: (userId: number) => void;
}

function DeleteUserModal({ open, onClose, userId, onDelete }: DeleteUserModalProps) {
    const { handleDeleteClick, handleDeleteUser } = useUserManagement();

    const selectedUserId = useSelector((state: RootState) => state.userManagement.selectedRows[0] || null);
    //  const handleDeleteClick = () => {
    //     if (selectedUserId !== null) {
    //         handleDeleteUser(selectedUserId); // Delete the user with the given ID
    //         console.log("User Delete clicked", selectedUserId);
    //     }
    //     onClose();  // Close the modal after the deletion
    // };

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
                        Are you sure you want to delete this user?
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

export default DeleteUserModal;
