import React, { useState } from "react";
import { styled } from "@mui/material/styles";
import { IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

const InputWrapper = styled("div")({
  position: "relative",
  width: "100%",
  display: "flex",
  alignItems: "center",
});

const StyledInput = styled("input")({
  width: "100%",
  padding: "8px 30px 8px 0", // Space for the eye icon
  border: "none",
  borderBottom: "2px solid #BCBCBC", // Default bottom border
  outline: "none",
  fontSize: "16px",
  color: "#333",
  backgroundColor: "transparent",
  transition: "border-color 0.3s ease",
  borderRadius:"0px",

  "&:focus": {
    borderBottom: "2px solid #8C8C8C", // Darker border on focus
  },

  "&::placeholder": {
    color: "#BCBCBC",
    fontSize: "14px",
  },

  "&:disabled": {
    borderBottom: "2px dashed #BCBCBC",
    backgroundColor: "#F5F5F5",
    cursor: "not-allowed",
  },
});

const ToggleButton = styled(IconButton)({
  position: "absolute",
  right: 0,
  padding: "4px",
});

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
}

const TextInput: React.FC<TextInputProps> = ({
  type = "text",
  value,
  onChange,
  placeholder,
  className,
  name,
  id,
  required = false,
  disabled = false,
  maxLength,
  autoComplete,
  ...rest
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  return (
    <InputWrapper>
      <StyledInput
        type={isPassword && showPassword ? "text" : type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={className}
        name={name}
        id={id}
        required={required}
        disabled={disabled}
        maxLength={maxLength}
        autoComplete={autoComplete}
        {...rest}
      />
      {isPassword && (
        <ToggleButton onClick={() => setShowPassword((prev) => !prev)} size="small">
          {showPassword ? <VisibilityOff /> : <Visibility />}
        </ToggleButton>
      )}
    </InputWrapper>
  );
};

export default TextInput;
