/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect } from "react";
import { Typography, Input, Box, Button, List, ListItem } from "@mui/material";
import style from "./AssessmentComponents.module.css";
import SubjectIcon from "@mui/icons-material/Subject";
import { useDispatch, useSelector } from "react-redux";
import {
  setNewComment,
  setSelectedRow,
  addComment,
} from "../../../../../redux/assessmentSlice";
import useAssessment, { SidebarItem } from "../useAssessmentView";
import { RootState } from "../../../../../redux/store";
import { EnhancedTable } from "../../../../../common/ui/EnhancedTable";

const AssessmentTable = ({ data = [] as SidebarItem[] }) => {
  const { openModal, handleOptionChange, handleRowClick, closeModal } =
    useAssessment();
  const dispatch = useDispatch();
  const { modalData, newComment, selectedOptions, selectedRow } = useSelector(
    (state: RootState) => state.assessment
  );

  useEffect(() => {
    if (data.length > 0) {
      dispatch(
        setSelectedRow({
          row: "0",
          deviceName: data[0].deviceRef,
        })
      );
    }
  }, [data, dispatch]);

  if (!Array.isArray(data) || data.length === 0) {
    return <div>No data available</div>;
  }
  const processedData = data.map((item, index) => ({
    id: `${index}`,
    deviceType: item.deviceType,
    stakeholder: item.AEInternalAssessor,
    questionnaire: item.qstnrName,
    deviceName: item.deviceRef,
    assessmentQuestion: item.qstnDesc,
    clientResponse: item.response,
    questionFinding: item.qstnFinding || "",
    rowData: { rowIndex: index, itemComments: [] },
    isFirstInGroup: true,
    groupId: `group-${index}`,
  }));

  const renderRadioButtons = (rowData: any) => {
    const {
      rowData: { rowIndex },
      questionFinding,
    } = rowData;
    const options = ["In Place", "Not in Place", "Not tested", "Not Applicable"];
    const selectedOption = selectedOptions[`${rowIndex}`] || questionFinding;

    return (
      <Box className={style.radioButtonsContainer}>
        <Box className={style.radioOptionsContainer}>
          {options.map((option) => (
            <label key={option} className={style.radioOptionLabel}>
              <input
                type="radio"
                name={`questionFinding-${rowIndex}`}
                checked={option === selectedOption}
                onChange={() => handleOptionChange(String(rowIndex), "", option)}
                onClick={(e) => e.stopPropagation()}
              />
              <p className={style.radioOptionText}>{option}</p>
            </label>
          ))}
        </Box>
        <Box className={style.reasonInputContainer} onClick={(e) => e.stopPropagation()}>
          <SubjectIcon className={style.reasonInputIcon} />
          <Input
            placeholder="Write reason for your finding here..."
            className={style.reasonInput}
          />
        </Box>
      </Box>
    );
  };

  const columns = [
    {
      key: "deviceType",
      header: "Device Type",
    },
    {
      key: "questionnaire",
      header: "Questionnaire & Stakeholder",
      render: (_: any, row: any) => (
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
              openModal(row.rowData.itemComments, String(row.rowData.rowIndex));
            }}
          >
            Add Comment 📝
          </Typography>
        </div>
      ),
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
      render: (_: any, row: any) => renderRadioButtons(row),
    },
  ];

  const getRowStyle = (row: any) => {
    const isSelected = selectedRow?.id === row.id;
    return {
      backgroundColor: isSelected ? "#f0f8ff" : undefined,
      borderTop: "4px solid #eaeaea",
    };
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

export default AssessmentTable;
