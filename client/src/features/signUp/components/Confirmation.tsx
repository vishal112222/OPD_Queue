import styles from "../styles/Confirmation.module.css";
import { Box, Modal } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { CircleCheckBig } from "lucide-react";


interface ConfirmationProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

function Confirmation({ open, onClose, onConfirm }: ConfirmationProps) {
  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      onConfirm();     // 👉 trigger the confirm
    }
  };

  return (
    <Modal open={open} onClose={onClose} aria-labelledby="modal-title">
      <Box className={styles.mainContainer}>
        <div className={styles.card}>
          <button className={styles.btnClose} onClick={onClose}>
            <CloseIcon />
          </button>

          {/* ✅ Circle Check Icon */}
          <CircleCheckBig className={styles.checkIcon} />

          <h3 className={styles.title}>Thanks for creating your account</h3>

          <p className={styles.subtitle}>
            Your security is our utmost priority. Once we verify your details,
            we will approve your account. Please keep checking your mail.
          </p>

          <div className={styles.checkboxWrapper}>
            <input
              type="checkbox"
              id="ack"
              className={styles.checkbox}
              onChange={handleCheckbox}  // ✅ triggers onConfirm
            />
            <label htmlFor="ack">I Acknowledge</label>
          </div>
        </div>
      </Box>
    </Modal>
  );
}

export default Confirmation;
