import React from "react";
import { Box, ToggleButtonGroup, ToggleButton } from "@mui/material";
import ListIcon from "@mui/icons-material/List";
import AppsIcon from "@mui/icons-material/Apps";
import styles from "../styles/ToggleViewSwicth.module.css";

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
    event: React.MouseEvent<HTMLElement>,
    newView: "list" | "grid" | null
  ) => {
    if (newView !== null) {
      console.log("View Mode Changed to:", newView, event);
      onChange(newView);
    }
  };

  return (
    <Box className={`${styles.toggleContainer} ${className || ""}`}>
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={handleViewChange}
        aria-label="View Mode Toggle"
        className={styles.toggleGroup}
      >
        {/* List View */}
        <ToggleButton
          value="list"
          aria-label="List View"
          className={`${styles.toggleButton} ${
            value === "list" ? styles.active : ""
          }`}
        >
          <ListIcon
            className={`${styles.toggleIcon} ${
              value === "list" ? styles.activeIcon : ""
            }`}
          />
        </ToggleButton>

        {/* Grid View */}
        <ToggleButton
          value="grid"
          aria-label="Grid View"
          className={`${styles.toggleButton} ${
            value === "grid" ? styles.active : ""
          }`}
        >
          <AppsIcon
            className={`${styles.toggleIcon} ${
              value === "grid" ? styles.activeIcon : ""
            }`}
          />
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
};

export default ToggleViewSwitch;
