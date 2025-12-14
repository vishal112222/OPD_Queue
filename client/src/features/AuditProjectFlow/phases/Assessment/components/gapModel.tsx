import React from "react";
import { Modal, Box, Typography, Button, IconButton, TextField } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import style from "./gapModal.module.css";
import { PlusIcon } from "lucide-react";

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
    <Modal 
      open={open} 
      onClose={onClose}
      sx={{
        zIndex: 3000, // Higher than expanded panel (2001)
      }}
    >
      <Box className={style.modalBox}>

        {/* Close Icon */}
        <IconButton onClick={onClose} className={style.closeBtn}>
          <CloseIcon />
        </IconButton>

        {/* Title */}
        <Typography className={style.addgaptitle}>
          Add gap title
        </Typography>

        {/* Title Input */}
        <TextField
          placeholder="Enter gap title here..."
          fullWidth
          value={title}
          InputProps={{ classes: { notchedOutline: style.noBorder } }}
          onChange={(e) => onTitleChange(e.target.value)}
          className={style.titleInput}
        />

        {/* Description */}
        <Typography className={style.gspdesc}>
          Add gap description here
        </Typography>

        <TextField
          placeholder="Enter gap description here..."
          fullWidth
          multiline
          minRows={3}
          value={description}
          InputProps={{ classes: { notchedOutline: style.noBorder } }}
          onChange={(e) => onChange(e.target.value)}
          className={style.descriptionInput}
        />

        {/* Save Button */}
        <Button
          variant="contained"
          onClick={() => onSave(title, description)}
          className={style.saveBtn}
        >
          Add <PlusIcon className={style.plusIcon}/>
        </Button>
      </Box>
    </Modal>
  );
};

export default GapDescriptionModal;
