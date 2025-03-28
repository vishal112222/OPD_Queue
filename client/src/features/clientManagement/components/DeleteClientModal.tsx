import Box from "@mui/material/Box";
import styles from "../styles/ClientManagement.module.css";
import CloseIcon from "@mui/icons-material/Close";
import { Modal } from "@mui/material";
import PrimaryButton from "../../../common/ui/PrimaryButton";
// import { deleteClient } from "../../../redux/clientManagementSlice";
// import { useAppDispatch } from "../../../redux/store";
// import useAxios from "../../../api/useAxios";

interface DeleteClientModalProps {
  open: boolean;
  onClose: () => void;
  clientId: number;
  // onDelete: (clientId: number) => void;
}

function DeleteClientModal({
  open,
  onClose,
  clientId,
}: DeleteClientModalProps) {
  // const dispatch = useAppDispatch(); 
  // const axiosInstance = useAxios();
  const handleDelete = () => {
    console.log("This is the clientId: ", clientId);
    // if (clientId !== null) {
    //   dispatch(deleteClient({clientId}));
    //   onClose();
    // }
  };
  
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
            <PrimaryButton
              className={styles.deleteButton}
              onClick={handleDelete}
            >
              Delete
            </PrimaryButton>
          </div>
        </Box>
      </Modal>
    </div>
  );
}

export default DeleteClientModal;
