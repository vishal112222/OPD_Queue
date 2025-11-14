import React from "react";
import { TextField, TextFieldProps } from "@mui/material";

type CommonTextFieldProps = TextFieldProps & {
  errorText?: string;
};

const CommonTextField: React.FC<CommonTextFieldProps> = ({
  errorText,
  ...props
}) => {
  return (
    <TextField
      {...props}
      variant="outlined"
      fullWidth
      size="small"
      error={!!errorText}
      helperText={errorText || ""}
      sx={{
        "& .MuiOutlinedInput-root": {
          fontSize: "0.9375rem",
          borderRadius: "0.5rem",
           backgroundColor: "#ffffff", 
          "& fieldset": {
            borderColor: "#D1D5DB",
          },
          "&:hover fieldset": {
            borderColor: "#9CA3AF",
          },
          "&.Mui-focused fieldset": {
            borderColor: "#000000",
            borderWidth: "1.5px",
          },
        },
        "& .MuiInputBase-input::placeholder": {
          color: "#9CA3AF",
          opacity: 1,
        },
      }}
    />
  );
};

export default CommonTextField;
