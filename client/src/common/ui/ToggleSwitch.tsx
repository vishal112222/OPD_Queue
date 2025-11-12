// ToggleViewSwitch.tsx
import React from "react";
import { Box, ToggleButtonGroup, ToggleButton } from "@mui/material";
import ListIcon from "@mui/icons-material/List";
import AppsIcon from "@mui/icons-material/Apps";

interface ToggleViewSwitchProps {
  value: "list" | "grid";
  onChange: (value: "list" | "grid") => void;
  className?: string;
}

const ToggleViewSwitch: React.FC<ToggleViewSwitchProps> = ({ value, onChange, className }) => {
  const handleViewChange = (_: React.MouseEvent<HTMLElement>, newView: string | null) => {
    if (newView === "list" || newView === "grid") {
      onChange(newView);
    }
  };

  return (
    <Box className={className}>
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={handleViewChange}
        aria-label="View Mode Toggle"
        sx={{
          borderRadius: "24px",
          backgroundColor: "#f5f5f5",
          boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
          height: "40px",
          // Additional styling if needed
        }}
      >
        <ToggleButton
          value="list"
          aria-label="List View"
          sx={{
            textTransform: "none",
            width: "40px",
            backgroundColor: value === "list" ? "#d32f2f" : "#faf6f6ff",
            color: value === "list" ? "#fff" : "#000",
            "&:hover": {
              backgroundColor: "#c62828",
              color: "#f7ededff",
            },
          }}
        >
          <ListIcon sx={{ color: value === "list" ? "#fff" : "inherit" }} />
        </ToggleButton>

        <ToggleButton
          value="grid"
          aria-label="Grid View"
          sx={{
            textTransform: "none",
            width: "40px",
            backgroundColor: value === "grid" ? "#d32f2f" : "#f8f1f1ff",
            color: value === "grid" ? "#fff" : "#000",
            "&:hover": {
              backgroundColor: "#c62828",
              color: "#0c0a0aff",
            },
          }}
        >
          <AppsIcon sx={{ color: value === "grid" ? "#fff" : "inherit" }} />
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
};

export default ToggleViewSwitch;
