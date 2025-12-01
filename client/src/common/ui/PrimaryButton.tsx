import React from "react";
import { Button } from "@mui/material";
import { styled } from "@mui/material/styles";

const StyledButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== 'noBorder',
})<{ noBorder?: boolean }>(({ noBorder }) => ({
  display: "flex",               // center layout
  justifyContent: "center",      // center horizontally
  alignItems: "center",          // center vertically
  gap: "0.3rem",                 // space between icon + text

  padding: "0rem 1rem",
  // width: "11rem",
  maxWidth: "fit-content",
  height: "2.25rem",
  whiteSpace: "nowrap",
  backgroundColor: "#DB1F42",
  color: "white",
  border: noBorder ? "none" : "1px solid #DB1F42",
  borderRadius: "2.5rem",
  fontSize: "12px",
  fontWeight: "500",
  boxShadow: "none",

  "&:hover": {
    backgroundColor: "#DB1F42",
    border: noBorder ? "none" : "1px solid #DB1F42",
  },
  "&:active": {
    backgroundColor: "#DB1F42",
    border: noBorder ? "none" : "1px solid #DB1F42",
  },
  
}));



const PrimaryButton = ({
  children,
  onClick,
  startIcon,
  endIcon,
  className,
  type = "button",
  disabled = false,
  noBorder = false, // default false
}: {
  children: React.ReactNode;
  onClick?: () => void;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  noBorder?: boolean; // new optional prop
}) => (
  <StyledButton
    variant="contained"
    onClick={onClick}
    startIcon={startIcon}
    endIcon={endIcon}
    className={className}
    type={type}
    disabled={disabled}
    noBorder={noBorder} // pass it to styled component
  >
    {children}
  </StyledButton>
);

export default PrimaryButton;