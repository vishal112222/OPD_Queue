import React, { useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Input,
  Box,
  Button,
  List,
  ListItem,
} from "@mui/material";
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

const renderRadioButtons = (rowIndex: number, refIndex: number, selectedOption: string, setOption: (option: string) => void) => {
  const options = ["In Place", "Not in Place", "Not tested", "Not Applicable"];
  return (
    <Box className={style.AssessmentTableRenderRadioButtonsCantainor}>
      {options.map((option) => (
        <label key={option} className={style.AssessmentTableRenderRadioButtons}>
          <input
            type="radio"
            name={`questionFinding-${rowIndex}-${refIndex}`}
            checked={option === selectedOption}
            onChange={() => setOption(option)}
          />
          <Typography sx={{ fontSize: "0.6rem", textAlign: "center" }}>
            {option}
          </Typography>
        </label>
      ))}
    </Box>
  );
};

const AssessmentTable = ({ data = [] as AssessmentData[] }) => {
  const { openModal, handleOptionChange, handleRowClick, closeModal } =
    useAssessment();
  const dispatch = useDispatch();
  const { modalData, newComment, selectedOptions, selectedRow } =
    useSelector((state: RootState) => state.assessment);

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

  return (
    <div>
      <TableContainer component={Paper}>
        <Table sx={{ width: "100%" }} aria-label="customized table">
          <TableHead className={style.tableHeader}>
            <TableRow>
              {[
                "Device Type",
                "Questionnaire & Stakeholder",
                "Device Reference",
                "Assessment Question",
                "Client Response",
                "Question Finding",
              ].map((header, index) => (
                <TableCell
                  key={index}
                  sx={{ border: "1px solid #e7e7e7", fontSize: "12px" }}
                >
                  {header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((item, rowIndex) => (
              <React.Fragment key={rowIndex}>
                {item.DeviceReference?.map((ref, refIndex) => (
                  <TableRow
                    key={`${rowIndex}-${refIndex}`}
                    sx={{
                      backgroundColor:
                        selectedRow?.id === `${rowIndex}-${refIndex}`
                          ? "#f0f8ff"
                          : "transparent",
                      cursor: "pointer",
                    }}
                    onClick={() =>
                      handleRowClick(ref.DeviceName, `${rowIndex}-${refIndex}`)
                    }
                  >
                    {refIndex === 0 && (
                      <TableCell
                        rowSpan={item.DeviceReference.length}
                        sx={{
                          backgroundColor: selectedRow?.id.startsWith(
                            `${rowIndex}`
                          )
                            ? "#f0f8ff"
                            : "transparent",
                          border: "1px solid #e7e7e7",
                          fontSize: "12px",
                        }}
                      >
                        {item.DeviceType}
                      </TableCell>
                    )}
                    {refIndex === 0 && (
                      <TableCell
                        rowSpan={item.DeviceReference.length}
                        sx={{
                          backgroundColor: selectedRow?.id.startsWith(
                            `${rowIndex}`
                          )
                            ? "#f0f8ff"
                            : "transparent",
                          border: "1px solid #e7e7e7",
                          textAlign: "left",
                        }}
                      >
                        <Typography
                          variant="body1"
                          component="strong"
                          sx={{ fontSize: "12px" }}
                        >
                          {item.Questionnaire}
                        </Typography>
                        <br />
                        <Typography
                          variant="body2"
                          component="em"
                          sx={{ fontSize: "12px" }}
                        >
                          {item.Stakeholder}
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
                            openModal(item.Comments, String(rowIndex));
                          }}
                        >
                          Add Comment 📝
                        </Typography>
                      </TableCell>
                    )}
                    <TableCell className={style.tableCell}>
                      {ref.DeviceName}
                    </TableCell>
                    <TableCell className={style.tableCell}>
                      {ref.AssessmentQuestion}
                    </TableCell>
                    <TableCell className={style.tableCell}>
                      {ref.ClientResponse}
                    </TableCell>
                    <TableCell className={style.tableCell}>
                      {renderRadioButtons(
                        rowIndex,
                        refIndex,
                        selectedOptions[`${rowIndex}-${refIndex}`] ? "In Place" : ref.QuestionFinding,
                        (newOption) =>
                          handleOptionChange(String(rowIndex), String(refIndex), newOption)
                      )}
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          width: "300px",
                          border: "1px solid #4c4c4c",
                          height: "25px",
                          marginTop: "4px",
                          backgroundColor: "#e7e7e7",
                        }}
                      >
                        <SubjectIcon sx={{ width: "20px", marginTop: "4px" }} />
                        <Input
                          placeholder="Write reason for your finding here..."
                          sx={{
                            textAlign: "left",
                            border: "0px",
                            height: "25px",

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
                    </TableCell>
                  </TableRow>
                ))}
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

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
            <Button onClick={() => dispatch(addComment())} style={{ marginRight: "10px" }}>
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
