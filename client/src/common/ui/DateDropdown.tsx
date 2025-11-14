import React from "react";
import { TextField, Box, IconButton } from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

interface DateDropdownProps {
  value: string | null;
  onChange: (value: string) => void;
  title?: string;
}

export default function DateDropdown({
  value,
  onChange,
  title = "Date Published",
}: DateDropdownProps) {
  const isEmpty = !value || value === "";

  const openPicker = () => {
    const input = document.getElementById("date-published-input") as HTMLInputElement;
    input?.showPicker?.();
  };

  return (
    <Box
      onClick={openPicker}
      sx={{
        width: 180,
        borderRadius: "24px",
        bgcolor: "white",
        border: "1px solid #e0e0e0",
        height: 40,
        display: "flex",
        alignItems: "center",
        padding: "0 12px",
        justifyContent: "space-between",
        cursor: "pointer",
        position: "relative",
      }}
    >
      {/* Placeholder (shows only when no date selected) */}
      {isEmpty && (
        <Box
          sx={{
            position: "absolute",
            left: 14,
            color: "#666",
            fontSize: 14,
            pointerEvents: "none",
          }}
        >
          {title}
        </Box>
      )}

      <TextField
        id="date-published-input"
        type="date"
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        variant="standard"
        InputProps={{
          disableUnderline: true,
          sx: {
            fontSize: 14,
            height: "40px",
            padding: 0,

            // hide native calendar icon
            "& input::-webkit-calendar-picker-indicator": {
              display: "none",
            },

            "& input": {
              padding: "0",
              cursor: "pointer",
              color: isEmpty ? "transparent" : "black", // hide text when empty
            },
          },
        }}
        sx={{ width: "100%" }}
      />

      <IconButton
        onClick={openPicker}
        sx={{
          padding: 0,
          marginLeft: 1,
          color: "#444",
        }}
      >
        <ArrowDropDownIcon />
      </IconButton>
    </Box>
  );
}
