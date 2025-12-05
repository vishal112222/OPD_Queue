import React from "react";
import { Modal, Box, Typography, Button, TextField, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import style from "./gapModal.module.css";

interface GapDescriptionModalProps {
  open: boolean;
  description: string;
  title: string;
  onChange: (val: string) => void;
  onTitleChange: (val: string) => void;
  onClose: () => void;
  onSave: (title: string, description: string) => void;
}

const GapDescriptionModal: React.FC<GapDescriptionModalProps> = ({
  open,
  description,
  title,
  onChange,
  onTitleChange,
  onClose,
  onSave,
}) => {
  return (
    <Modal open={open} onClose={onClose}>
      <Box className={style.modalBox}>

        {/* Close Icon */}
        <IconButton onClick={onClose} className={style.closeBtn}>
          <CloseIcon />
        </IconButton>

        {/* Title */}
        <Typography fontWeight={500} mb={0.5} mt={3}>
          Add gap title
        </Typography>

        {/* Title Input */}
        <TextField
          placeholder="Enter gap title here..."
          fullWidth
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          className={style.titleInput}
        />

        {/* Description */}
        <Typography fontWeight={500} mb={1} mt={2}>
          Add gap description here
        </Typography>

        <TextField
          placeholder="Enter gap description here..."
          fullWidth
          multiline
          minRows={3}
          value={description}
          onChange={(e) => onChange(e.target.value)}
          className={style.descriptionInput}
        />

        {/* Save Button */}
        <Button
          variant="contained"
          onClick={() => onSave(title, description)}
          className={style.saveBtn}
        >
          Add +
        </Button>
      </Box>
    </Modal>
  );
};

export default GapDescriptionModal;
