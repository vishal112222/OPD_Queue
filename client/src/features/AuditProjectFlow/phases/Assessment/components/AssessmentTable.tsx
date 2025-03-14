import React, { useEffect } from "react";
import { Typography, Input, Box, Button, List, ListItem } from "@mui/material";
import style from "./AssessmentComponents.module.css";
import SubjectIcon from "@mui/icons-material/Subject";
import { useDispatch, useSelector } from "react-redux";
import {
  setNewComment,
  setSelectedRow,
  addComment,
} from "../../../../../redux/assessmentSlice";
import useAssessment from "../useAssessmentView";
import { RootState } from "../../../../../redux/store";
import { EnhancedTable } from "../../../../../common/ui/EnhancedTable";

interface DeviceReference {
  DeviceName: string;
  AssessmentQuestion: string;
  ClientResponse: string;
  QuestionFinding: string;
  ResponseReason: string;
}

interface Comment {
  Date: string;
  Comment: string;
}

interface AssessmentData {
  DeviceType: string;
  Questionnaire: string;
  Stakeholder: string;
  DeviceReference: DeviceReference[];
  Comments: Comment[];
}

const AssessmentTable = ({ data = [] as AssessmentData[] }) => {
  const { openModal, handleOptionChange, handleRowClick, closeModal } =
    useAssessment();
  const dispatch = useDispatch();
  const { modalData, newComment, selectedOptions, selectedRow } = useSelector(
    (state: RootState) => state.assessment
  );

  useEffect(() => {
    if (data.length > 0 && data[0].DeviceReference.length > 0) {
      dispatch(
        setSelectedRow({
          row: "0-0",
          deviceName: data[0].DeviceReference[0].DeviceName,
        })
      );
    }
  }, [data, dispatch]);

  if (!Array.isArray(data) || data.length === 0) {
    return <div>No data available</div>;
  }

  // Create a flattened data structure for the table
  const tableData = data.flatMap((item, rowIndex) => {
    // Create a group identifier for this group of rows
    const groupId = `group-${rowIndex}`;

    return item.DeviceReference.map((ref, refIndex) => ({
      id: `${rowIndex}-${refIndex}`,
      groupId,
      deviceType: item.DeviceType,
      questionnaire: item.Questionnaire,
      stakeholder: item.Stakeholder,
      deviceName: ref.DeviceName,
      assessmentQuestion: ref.AssessmentQuestion,
      clientResponse: ref.ClientResponse,
      questionFinding: ref.QuestionFinding,
      responseReason: ref.ResponseReason,
      rowData: { rowIndex, refIndex, itemComments: item.Comments },
      isFirstInGroup: refIndex === 0,
      groupLength: item.DeviceReference.length,
    }));
  });

  // Function to process and merge rows for the same device type
  const processTableData = (data:any) => {
    // Track already processed groups
    const processedGroups = new Set();

    return data.map((row:any) => {
      if (!row.isFirstInGroup || processedGroups.has(row.groupId)) {
        return {
          ...row,
          // For non-first rows, hide the group data
          _deviceType: "", 
          _questionnaire: "",
          _stakeholder: "",
          _addComment: false,
        };
      }

      // Mark this group as processed
      processedGroups.add(row.groupId);

      return {
        ...row,
        // For first row, show group data
        _deviceType: row.deviceType,
        _questionnaire: row.questionnaire,
        _stakeholder: row.stakeholder,
        _addComment: true,
      };
    });
  };

  const processedData = processTableData(tableData);

  const renderRadioButtons = (rowData: any) => {
    const {
      rowData: { rowIndex, refIndex },
      questionFinding,
    } = rowData;
    const options = [
      "In Place",
      "Not in Place",
      "Not tested",
      "Not Applicable",
    ];
    const selectedOption =
      selectedOptions[`${rowIndex}-${refIndex}`] || questionFinding;

    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          width: "100%",
          flex: 1,
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            marginBottom: "1rem",
            height: "auto",
          }}
        >
          {options.map((option) => (
            <label
              key={option}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                margin: "0 2px",
              }}
            >
              <input
                type="radio"
                name={`questionFinding-${rowIndex}-${refIndex}`}
                checked={option === selectedOption}
                onChange={() =>
                  handleOptionChange(String(rowIndex), String(refIndex), option)
                }
                onClick={(e) => e.stopPropagation()}
              />
              <Typography
                sx={{
                  fontSize: "0.6rem",
                  textAlign: "center",
                  whiteSpace: "nowrap",
                }}
              >
                {option}
              </Typography>
            </label>
          ))}
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            width: "100%",
            border: "1px solid #4c4c4c",
            height: "25px",
            marginTop: "4px",
            backgroundColor: "#e7e7e7",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <SubjectIcon sx={{ width: "20px", marginTop: "4px" }} />
          <Input
            placeholder="Write reason for your finding here..."
            sx={{
              textAlign: "left",
              border: "0px",
              height: "25px",
              width: "100%",
              "& input::placeholder": {
                fontSize: "12px",
              },
              "&:before": {
                borderBottom: "none",
              },
              "&:after": {
                borderBottom: "none",
              },
              "&:hover:not(.Mui-disabled):before": {
                borderBottom: "none",
              },
            }}
          />
        </Box>
      </Box>
    );
  };

  interface TableColumn {
    key: string;
    header: string;
    render?: (value: any, row: any) => JSX.Element | null;
  }
  
  const columns: TableColumn[] = [
    {
      key: "_deviceType", // Use the processed display fields
      header: "Device Type",
    },
    {
      key: "_questionnaire", // Use the processed display fields
      header: "Questionnaire & Stakeholder",
      render: (value, row) => {
        // Only render content for the first row in each group
        if (!row._addComment) return null;

        return (
          <div>
            <Typography
              variant="body1"
              component="strong"
              sx={{ fontSize: "12px" }}
            >
              {row.questionnaire}
            </Typography>
            <br />
            <Typography
              variant="body2"
              component="em"
              sx={{ fontSize: "12px" }}
            >
              {row.stakeholder}
            </Typography>
            <br />
            <Typography
              variant="body2"
              component="span"
              sx={{
                cursor: "pointer",
                color: "blue",
                fontSize: "12px",
              }}
              onClick={(e) => {
                e.stopPropagation();
                openModal(
                  row.rowData.itemComments,
                  String(row.rowData.rowIndex)
                );
              }}
            >
              Add Comment 📝
            </Typography>
          </div>
        );
      },
    },
    {
      key: "deviceName",
      header: "Device Reference",
    },
    {
      key: "assessmentQuestion",
      header: "Assessment Question",
    },
    {
      key: "clientResponse",
      header: "Client Response",
    },
    {
      key: "questionFinding",
      header: "Question Finding",
      render: (_, row) => renderRadioButtons(row),
    },
  ];

  // Custom row styling to visually group rows
  const getRowStyle = (row:any) => {
    const isSelected = selectedRow?.id === row.id;
    const isSelectedGroup =
      selectedRow?.id.split("-")[0] === row.id.split("-")[0];

    // Add visual styling to make the rows appear grouped
    const style: React.CSSProperties = {
      backgroundColor: isSelected
        ? "#f0f8ff"
        : isSelectedGroup
        ? "#f9fafb"
        : undefined,
    };

    // If this is the first row in a group, add a top border
    if (row.isFirstInGroup) {
      style.borderTop = "4px solid #eaeaea";
    }

    console.log("Row Style for:", row.id, style);
    return style;
  };

  return (
    <div>
      <EnhancedTable
        columns={columns}
        data={processedData}
        onRowClick={(row) => handleRowClick(row.deviceName, row.id)}
        idField="id"
        getRowStyle={getRowStyle}
      />

      {modalData && (
        <Box className={style.modalDataContainer}>
          <Typography>Comments</Typography>
          <List>
            {modalData.comments.map((comment, idx) => (
              <ListItem key={idx}>
                <strong>{comment.Date}:</strong> {comment.Comment}
              </ListItem>
            ))}
          </List>
          <textarea
            value={newComment}
            onChange={(e) => dispatch(setNewComment(e.target.value))}
            placeholder="Add a comment"
            style={{ width: "100%", height: "50px", marginTop: "10px" }}
          />
          <Box
            sx={{
              marginTop: "10px",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <Button
              onClick={() => dispatch(addComment())}
              style={{ marginRight: "10px" }}
            >
              Add Comment
            </Button>
            <Button onClick={closeModal}>Close</Button>
          </Box>
        </Box>
      )}
      {modalData && <div className={style.TableModal} onClick={closeModal} />}
    </div>
  );
};

export default AssessmentTable;
