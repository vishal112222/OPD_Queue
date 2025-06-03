import React from "react";
import { Modal, Box, Typography} from "@mui/material";
import PrimaryButton from "../../../../common/ui/PrimaryButton";

interface DraftWarningModalProps {
  open: boolean;
  onClose: () => void;
  message: string;
}

const DraftWarningModal: React.FC<DraftWarningModalProps> = ({ open, onClose, message }) => (
  <Modal
    open={open}
    onClose={onClose}
    aria-labelledby="draft-warning-title"
    aria-describedby="draft-warning-description"
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backdropFilter: "blur(2px)",
    }}
  >
    <Box
      sx={{
        bgcolor: "background.paper",
        boxShadow: 24,
        p: 4,
        borderRadius: 2,
        minWidth: 340,
        maxWidth: "90vw",
        textAlign: "center",
      }}
    >
      <Typography id="draft-warning-title" variant="body1" gutterBottom>
       {message}
      </Typography>
      <PrimaryButton children={"OK"} onClick={onClose} />
    </Box>
  </Modal>
);

export default DraftWarningModal;