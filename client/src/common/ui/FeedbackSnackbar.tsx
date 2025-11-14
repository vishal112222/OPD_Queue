import React from "react";
import { Snackbar, Alert, Box } from "@mui/material";

interface FeedbackSnackbarProps {
  open: boolean;
  message: string;
  severity: "success" | "error" | "info" | "warning";
  onClose: () => void;
  autoHideDuration?: number;
}

const FeedbackSnackbar: React.FC<FeedbackSnackbarProps> = ({
  open,
  message,
  severity,
  onClose,
  autoHideDuration = 4000,
}) => {
  return (
    <Snackbar
      open={open}
      autoHideDuration={autoHideDuration}
      onClose={onClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      
    >
      <Alert
        icon={false}
        severity={severity}
        sx={{
          width: "auto",
          backgroundColor: severity === "success" ? "#E6F7ED" : undefined, 
          color: "#1B7A4E", 
          borderRadius: "20px",
          padding: "0.1rem 1.2rem",
          margin: "0.8rem"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              backgroundColor: "#1B7A4E",
              marginRight: "8px",
            }}
          />
          {message}
        </div>
      </Alert>
    </Snackbar>
  );
};

export default FeedbackSnackbar;
