import { Box, IconButton, Typography } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import SelectDropdown from "../../../../../common/ui/SelectDropdown";
import { EvidenceType } from "./useEvidenceUpload";
import styles from "./Evidence.module.css";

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
      value: item.name, // Use the name as value for proper matching
    }));

  const formatStatusOptions = (statuses: string[]) =>
    statuses.map((status) => ({
      label: status,
      value: status,
    }));

  // Helper function to get evidence names from stored evidence objects
  const getEvidenceNames = (
    evidenceData: string | string[] | object[] | undefined
  ): string[] => {
    if (!evidenceData) return [];
    const evidenceArray = Array.isArray(evidenceData)
      ? evidenceData
      : [evidenceData];
    return evidenceArray
      .map((item) => {
        if (typeof item === "object" && item !== null && "name" in item) {
          return (item as { name: string }).name;
        }

        if (typeof item === "string") {
          try {
            const evidenceObj = JSON.parse(item);
            return evidenceObj.name;
          } catch {
            return item;
          }
        }
        // Fallback
        return String(item);
      })
      .filter((name, index, arr) => arr.indexOf(name) === index);
  };

  console.log(newEvidenceOptions);

  return [
    {
      key: "controlNumber",
      header: "Control Number",
      render: (_: unknown, row: { controlNumber: string }) => (
        <Box className={styles.statusLabel}>
          {row.controlNumber?.replace("Control-", "")}
        </Box>
      ),
    },
    {
      key: "gapDescription",
      header: "Gap description",
      render: (_: unknown, row: { id: number; gapDescription: string; status: string }) => (
        <Typography
          onClick={() => row.status !== "Resolved" && handleAddDescription(row.id)}
          className={`${styles.addDescriptionText} ${row.status === "Resolved" ? styles.disabled : ""}`}
          style={{ cursor: row.status === "Resolved" ? "not-allowed" : "pointer", opacity: row.status === "Resolved" ? 0.6 : 1 }}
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
      render: (
        _: unknown,
        row: {
          oldEvidence: string | string[] | object[] | undefined;
          id: number;
          status: string;
        }
      ) => (
        <SelectDropdown
          className={styles.selectBox}
          isMultiple={true}
          options={formatEvidenceOptions(oldEvidenceOptions)}
          value={getEvidenceNames(row.oldEvidence)}
          placeholder="Select previous evidence"
          onChange={(e) => handleOnChange(e, row.id, "oldEvidence")}
          disabled={row.status === "Resolved"}
          renderValue={(selected: unknown) => {
            const selectedArray = Array.isArray(selected)
              ? (selected as string[])
              : [];

            if (selectedArray.length === 0) {
              return (
                <span className={styles.placeholder}>
                  Select previous evidence
                </span>
              );
            }

            return (
              <span className={styles.truncateValue}>
                {selectedArray.join(", ")}
              </span>
            );
          }}
        />
      ),
    },
    // {
    //   key: "currentEvidence",
    //   header: "Latest evidence uploaded",
    //   render: (_: unknown, row: { evidence: string | string[] | object[] | undefined; id: number; }) => (
    //     <SelectDropdown
    //       isMultiple={true}
    //       options={formatEvidenceOptions(newEvidenceOptions)}
    //       value={getEvidenceNames(row.evidence)}
    //       onChange={(e) => handleOnChange(e, row.id, "evidence")}
    //       placeholder="Select latest evidence"
    //     />
    //   ),
    // },
    {
      key: "status",
      header: "Status",
      render: (_: unknown, row: { status: string; id: number }) => (
        <SelectDropdown
          isMultiple={false}
          options={formatStatusOptions(statusOptions)}
          value={row.status || statusOptions[0]}
          onChange={(e) => handleOnChangeStatus(e, row.id)}
          placeholder="Select status"
          disabled={row.status === "Resolved"}
          MenuProps={{
            PaperProps: {
              sx: {
                zIndex: 3000, // Higher than expanded panel (2001)
              },
            },
          }}
        />
      ),
    },
    {
      key: "action",
      header: "Action",
      render: (_: unknown, row: { id: number; status: string }) => (
        <IconButton
          size="small"
          onClick={() => row.status !== "Resolved" && onDeleteRow(row.id)}
          disabled={row.status === "Resolved"}
          className={styles.iconStyle}
        >
          <DeleteIcon />
        </IconButton>
      ),
    },
  ];
};
