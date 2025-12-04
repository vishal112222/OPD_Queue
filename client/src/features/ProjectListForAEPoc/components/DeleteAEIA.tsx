import {
  Dialog,
  DialogContent,
} from "@mui/material";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import styles from "./AddNewAEIACard.module.css";

interface DeleteAEIAProps {
  open: boolean;
  onClose: () => void;
  assessorToDelete: { name?: string } | null;
  handleDeleteAssessor: () => void;
}

const DeleteAEIA = ({ open, onClose, assessorToDelete, handleDeleteAssessor }: DeleteAEIAProps) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      sx={{ "& .MuiDialog-paper": { borderRadius: "8px" } }}
    >
      <DialogContent>
        Are you sure you want to delete{" "}
        <strong>{assessorToDelete?.name || "this assessor"}</strong>
      </DialogContent>

      <div className={styles.cancelDelete}>
        <PrimaryButton
          children={"Cancel"}
          onClick={onClose}
          className={styles.Cancel}
        />

        <PrimaryButton children={"Delete"} onClick={handleDeleteAssessor}/>
      </div>
    </Dialog>
  );
};

export default DeleteAEIA;
