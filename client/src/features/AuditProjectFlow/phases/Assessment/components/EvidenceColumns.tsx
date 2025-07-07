/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Select, MenuItem, IconButton, Typography } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const GAP_EVIDENCE_OPTIONS = ["Attached evidence", "No evidence", "Pending"];

export const gapEvidenceColumns = (
    onDeleteRow: (id: number) => void,
    handleAddDescription: (id: number) => void
  ) => [
    {
      key: "controlNumber",
      header: "Control number",
      render: (_: any, row: any) => (
        <Box
          sx={{
            backgroundColor: "#E6F5FF",
            padding: "2px 8px",
            borderRadius: "12px",
            display: "inline-block",
            fontSize: "12px",
            color: "#007bff",
            fontWeight: 500,
          }}
        >
          {row.controlNumber}
        </Box>
      ),
    },
    {
        key: "gapDescription",
        header: "Gap description",
        render: (_: any, row: any) => (
          <Typography
            onClick={() => handleAddDescription(row.id)}
            sx={{ color: "#d32f2f", cursor: "pointer", fontSize: "14px" }}
          >
            {row.gapDescription ? row.gapDescription.slice(0, 30) + "..." : "Click here to add gap description"}
          </Typography>
        ),
      },
    {
      key: "currentEvidence",
      header: "Current evidence uploaded",
      render: (_: any, row: any) => (
        <Select
          variant="outlined"
          size="small"
          sx={{
            backgroundColor: "#fff",
            borderRadius: "25px",
            fontSize: "13px",
            width: "180px",
            paddingY: "2px",
          }}
          value={row.evidence}
          displayEmpty
        >
          {GAP_EVIDENCE_OPTIONS.map((opt) => (
            <MenuItem key={opt} value={opt}>
              {opt}
            </MenuItem>
          ))}
        </Select>
      ),
    },
    {
      key: "action",
      header: "Action",
      render: (_: any, row: any) => (
        <IconButton
          size="small"
          onClick={() => onDeleteRow(row.id)}
          sx={{
            color: "#9e9e9e",
            "&:hover": {
              color: "#d32f2f",
            },
          }}
        >
          <DeleteIcon />
        </IconButton>
      ),
    },
  ];
  
