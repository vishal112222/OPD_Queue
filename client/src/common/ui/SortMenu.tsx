"use client";
 
import { Menu, MenuItem, Box } from "@mui/material";
import React from "react";
 
const DEFAULT_SORT_OPTIONS = [
  { value: "name_asc", label: "A → Z" },
  { value: "name_desc", label: "Z → A" },
  { value: "oldest", label: "↑ Oldest First" },
  { value: "newest", label: "↓ Newest First" },
];
 
// ---------- Types ----------
interface SortOption {
  value: string;
  label: string;
}
 
interface SortMenuProps {
  anchorEl: HTMLElement | null;
  open: boolean;
  onClose: () => void;
  sortOption: string;
  onSelect: (value: string) => void;
  options?: SortOption[];
}
 
// ---------- Inline Styles ----------
const styles = {
  menuItem: {
    display: "flex",
    alignItems: "center",
  } as React.CSSProperties,
 
  selected: {
    color: "#DB1F42",
    fontWeight: 600,
  } as React.CSSProperties,
 
  unselected: {
    color: "inherit",
    fontWeight: 400,
  } as React.CSSProperties,
 
  circle: {
    width: "14px",
    height: "14px",
    borderRadius: "50%",
    marginRight: "8px",
    backgroundColor: "#D5D7DA",
  } as React.CSSProperties,
 
  circleSelected: {
    backgroundColor: "#DB1F42",
  } as React.CSSProperties,
};
 
// ---------- Component ----------
const SortMenu: React.FC<SortMenuProps> = ({
  anchorEl,
  open,
  onClose,
  sortOption,
  onSelect,
  options = DEFAULT_SORT_OPTIONS,
}) => {
  return (
    <Menu anchorEl={anchorEl} open={open} onClose={onClose}>
      {options.map((opt) => {
        const isSelected = sortOption === opt.value;
 
        return (
          <MenuItem
            key={opt.value}
            onClick={() => onSelect(opt.value)}
            style={{
              ...styles.menuItem,
              ...(isSelected ? styles.selected : styles.unselected),
            }}
          >
            <Box
              style={{
                ...styles.circle,
                ...(isSelected ? styles.circleSelected : {}),
              }}
            />
            {opt.label}
          </MenuItem>
        );
      })}
    </Menu>
  );
};
 
export default SortMenu;