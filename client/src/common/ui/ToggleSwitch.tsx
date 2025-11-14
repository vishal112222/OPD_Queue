import React from "react";
import { Box, ToggleButtonGroup, ToggleButton } from "@mui/material";
import ListIcon from "@mui/icons-material/List";
import AppsIcon from "@mui/icons-material/Apps";
import "../styles/ToggleViewSwicth.module.css"

interface ToggleViewSwitchProps {
  value: "list" | "grid";
  onChange: (value: "list" | "grid") => void;
  className?: string;
}

const ToggleViewSwitch: React.FC<ToggleViewSwitchProps> = ({
  value,
  onChange,
  className,
}) => {
  const handleViewChange = (
    _: React.MouseEvent<HTMLElement>,
    newView: string | null
  ) => {
    if (newView === "list" || newView === "grid") {
      onChange(newView);
    }
  };

  return (
    <Box className={`toggle-view-container ${className || ""}`}>
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={handleViewChange}
        aria-label="View Mode Toggle"
        className="toggle-group"
      >
        <ToggleButton
          value="list"
          aria-label="List View"
          className={`toggle-button ${value === "list" ? "active" : ""}`}
        >
          <ListIcon className="toggle-icon" />
        </ToggleButton>

        <ToggleButton
          value="grid"
          aria-label="Grid View"
          className={`toggle-button ${value === "grid" ? "active" : ""}`}
        >
          <AppsIcon className="toggle-icon" />
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
};

export default ToggleViewSwitch;
