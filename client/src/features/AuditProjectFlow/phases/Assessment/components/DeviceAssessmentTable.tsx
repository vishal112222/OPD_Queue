/* eslint-disable @typescript-eslint/no-explicit-any */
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
  AEInternalAssessor: string;
  DeviceReference: DeviceReference[];
  Comments: Comment[];
}

const DeviceAssessmentTable = ({ data = [] as AssessmentData[] }) => {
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

  const tableData = data.flatMap((item, rowIndex) => {
    const groupId = `group-${rowIndex}`;
    return item.DeviceReference.map((ref, refIndex) => ({
      id: `${rowIndex}-${refIndex}`,
      groupId,
      deviceType: item.DeviceType,
      questionnaire: item.Questionnaire,
      stakeholder: item.AEInternalAssessor,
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

  const processTableData = (data:any) => {
    const processedGroups = new Set();
    return data.map((row: any) => {
      if (!row.isFirstInGroup || processedGroups.has(row.groupId)) {
        return {
          ...row,
          _deviceType: "", 
          _questionnaire: "",
          _stakeholder: "",
          _addComment: false,
        };
      }
      processedGroups.add(row.groupId);
      return {
        ...row,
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
      <Box className={style.radioButtonsContainer}>
        <Box className={style.radioOptionsContainer}>
          {options.map((option) => (
            <label key={option} className={style.radioOptionLabel}>
              <input
                type="radio"
                name={`questionFinding-${rowIndex}-${refIndex}`}
                checked={option === selectedOption}
                onChange={() =>
                  handleOptionChange(String(rowIndex), String(refIndex), option)
                }
                onClick={(e) => e.stopPropagation()}
              />
              <p className={style.radioOptionText}>
                {option}
              </p>
            </label>
          ))}
        </Box>
        <Box
          className={style.reasonInputContainer}
          onClick={(e) => e.stopPropagation()}
        >
          <SubjectIcon className={style.reasonInputIcon} />
          <Input
            placeholder="Write reason for your finding here..."
            className={style.reasonInput}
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
      key: "_deviceType", 
      header: "Device Type",
    },
    {
      key: "_questionnaire", 
      header: "Questionnaire & Stakeholder",
      render: (value, row) => {
        console.log(value);
        if (!row._addComment) return null;
        return (
          <div>
            <Typography
              variant="body1"
              component="strong"
              className={style.questionnaireTitle}
            >
              {row.questionnaire}
            </Typography>
            <br />
            <Typography
              variant="body2"
              component="em"
              className={style.stakeholderText}
            >
              {row.stakeholder}
            </Typography>
            <br />
            <Typography
              variant="body2"
              component="span"
              className={style.addCommentText}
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
      key: "Devicereffinding",
      header: "Device ref. finding",
      render: (_: any, row: any) => renderRadioButtons(row),
    },
  ];

  const getRowStyle = (row:any) => {
    const isSelected = selectedRow?.id === row.id;
    const isSelectedGroup =
      selectedRow?.id.split("-")[0] === row.id.split("-")[0];

    const style: React.CSSProperties = {
      backgroundColor: isSelected
        ? "#f0f8ff"
        : isSelectedGroup
        ? "#f9fafb"
        : undefined,
    };

    if (row.isFirstInGroup) {
      style.borderTop = "4px solid #eaeaea";
    }
    return style;
  };

  return (
    <div className={style.tableContainer}>
      <EnhancedTable
        columns={columns}
        data={processedData}
        onRowClick={(row) => handleRowClick(row.deviceName, row.id)}
        idField="id"
        getRowStyle={getRowStyle}
      />
      {modalData && (
        <Box className={style.assessmentModalDataContainer}>
          <Typography>Comments</Typography>
          <List className={style.modalCommentList}>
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
            className={style.commentTextarea}
          />
          <Box className={style.modalButtonContainer}>
            <Button
              onClick={() => dispatch(addComment())}
              className={style.addCommentButton}
            >
              Add Comment
            </Button>
            <Button onClick={closeModal}>Close</Button>
          </Box>
        </Box>
      )}
      {modalData && <div className={style.assessmentTableModal} onClick={closeModal} />}
    </div>
  );
};

export default DeviceAssessmentTable;