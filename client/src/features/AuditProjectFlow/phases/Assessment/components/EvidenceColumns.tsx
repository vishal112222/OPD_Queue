/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, IconButton, Typography } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import SelectDropdown from "../../../../../common/ui/SelectDropdown";
import { EvidenceType } from "./Evidence";

export const gapEvidenceColumns = (
  onDeleteRow: (id: number) => void,
  handleAddDescription: (id: number) => void,
  handleOnChange: (
    event: React.ChangeEvent<{ value: unknown }>,
    rowId: number,
    field: "evidence" | "oldEvidence"
  ) => void,
  handleOnChangeStatus: (
    event: React.ChangeEvent<{ value: unknown }>,
    rowId: number
  ) => void,
  newEvidenceOptions: EvidenceType[],
  oldEvidenceOptions: EvidenceType[],
  statusOptions: string[]
) => {

  const formatEvidenceOptions = (list: EvidenceType[]) =>
    list.map((item) => ({
      label: item.name,
      value: item.name,
    }));

  const formatStatusOptions = (statuses: string[]) =>
    statuses.map((status) => ({
      label: status,
      value: status,
    }));

    
  return [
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
          {row.gapDescription
            ? row.gapDescription.slice(0, 30) + "..."
            : "Click here to add gap description"}
        </Typography>
      ),
    },
    {
      key: "oldEvidence",
      header: "Previous evidence uploaded",
      render: (_: any, row: any) => (
        <SelectDropdown
          isMultiple={true}
          options={formatEvidenceOptions(oldEvidenceOptions)}
          value={Array.isArray(row.oldEvidence) ? row.oldEvidence : []}
          onChange={(e) => handleOnChange(e, row.id, "oldEvidence")}
          placeholder="Select previous evidence"
        />
      ),
    },
    {
      key: "currentEvidence",
      header: "Latest evidence uploaded",
      render: (_: any, row: any) => (
        <SelectDropdown
          isMultiple={true}
          options={formatEvidenceOptions(newEvidenceOptions)}
          value={Array.isArray(row.evidence) ? row.evidence : []}
          onChange={(e) => handleOnChange(e, row.id, "evidence")}
          placeholder="Select latest evidence"
        />
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (_: any, row: any) => (
        <SelectDropdown
          isMultiple={false}
          options={formatStatusOptions(statusOptions)}
          value={row.status || statusOptions[0]}
          onChange={(e) => handleOnChangeStatus(e, row.id)}
          placeholder="Select status"
        />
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
};
