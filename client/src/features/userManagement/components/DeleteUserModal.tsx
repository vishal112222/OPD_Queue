import Box from "@mui/material/Box";
import styles from "./DeleteUserModel.module.css";
import CloseIcon from "@mui/icons-material/Close";
import { Modal } from "@mui/material";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import useUserManagement from "../useUserManagement";

interface DeleteUserModalProps {
  open: boolean;
  onClose: () => void;
  userId: string ;
  onDelete: (userId: string) => void;
}

function DeleteUserModal({ open, onClose, userId, onDelete  }: DeleteUserModalProps) {

  const {  handleDeleteUser} = useUserManagement();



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
            <PrimaryButton className={styles.deleteButton} onClick={() => handleDeleteUser(userId, onDelete, onClose)}>
              Delete
            </PrimaryButton>
          </div>
        </Box>
      </Modal>
    </div>
  );
}

export default DeleteUserModal;
