/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, IconButton, Typography } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import SelectDropdown from "../../../../../common/ui/SelectDropdown";
import styles from "./AssesmentComponen.module.css";
const GAP_EVIDENCE_OPTIONS = ["Attached evidence", "No evidence", "Pending"];

export const gapEvidenceColumns = (
    onDeleteRow: (id: number) => void,
    handleAddDescription: (id: number) => void,
    handleOnChange: (event: React.ChangeEvent<{ value: unknown }>, rowId: number) => void
  ) => [
    {
      key: "controlNumber",
      header: "Control Number",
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
            sx={{ color: "#d32f2f", cursor: "pointer", fontSize: "12px" }}
          >
            {row.gapDescription ? row.gapDescription.slice(0, 30) + "..." : "Click here to add gap description"}
          </Typography>
        ),
      },
      {
        key: "currentEvidence",
        header: "Current evidence uploaded",
        render: (_: any, row: any) => (
          <SelectDropdown
            isMultiple={true}
            options={GAP_EVIDENCE_OPTIONS}
            value={Array.isArray(row.evidence) ? row.evidence : []}
            onChange={(e) => handleOnChange(e, row.id)}
            placeholder="Select an option"
          />
        ),
      },
    {
      key: "status",
      header: "Status",
      render: () => (
        <span className={`${styles.statusChip}`}>Yet To Be start</span>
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
  
