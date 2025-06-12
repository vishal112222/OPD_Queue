/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect } from "react";
import { Typography, Input, Box, Button, List, ListItem } from "@mui/material";
import style from "./AssessmentComponents.module.css";
import { useDispatch, useSelector } from "react-redux";
import styles from "../../../styles/PV360.module.css";
import {
  setNewComment,
  setSelectedRow,
  addComment,
} from "../../../../../redux/assessmentSlice";
import useAssessment, { SidebarItem } from "../useAssessmentView";
import { RootState } from "../../../../../redux/store";
import { EnhancedTable } from "../../../../../common/ui/EnhancedTable";
import {  
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";
import VisibilityIcon from '@mui/icons-material/Visibility';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CheckToggle from "../../../../../common/component/CheckToggle";
import IconLabel from "../../../../../common/component/IconLable";

const AssessmentTable = ({ data = [] as SidebarItem[] }) => {
  const { openModal, handleRowClick, closeModal } =
    useAssessment();
  const dispatch = useDispatch();
  const { modalData, newComment,  selectedRow } = useSelector(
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

  const renderRadioButtons = () => {

    const options = ["In Place", "Not in Place", "Not tested", "Not Applicable"];
    let selectedOption = options[0];

    return (
      <Box className={style.radioButtonsContainer}>
        <FormControl variant="outlined" sx={{ minWidth: 100 }}>
            <Select
               value={selectedOption}
               onChange={(e) => selectedOption = e.target.value}
              labelId="sort-select-label"
              id="sort-select"
              className={styles.customSelect}
              >
              {options.map((data, index) => (
                <MenuItem key={index} value={data}>
                  <Typography>{data}</Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        <Box className={style.reasonInputContainer} onClick={(e) => e.stopPropagation()}>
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
      render: (_: any, row: any) => (
        <CheckToggle
        label={row.deviceName}
        onToggle={(val) => console.log('Checked:', val)}
        className={style.questionnaireTitle}
      />
      ),
    },
    {
      key: "clientResponse",
      header: "Client Response",
      render: (_: any, row: any) => (
        <IconLabel
          items={[
            {
              icon: <VisibilityIcon fontSize="small" />,
              label: 'See client response',
              onClick: () => console.log('View clicked', row),
            },
            {
              icon: <AutoAwesomeIcon fontSize="small" />,
              label: 'Generate AI response',
              onClick: () => console.log('Generate clicked', row),
            },
          ]}
        />
      ),
    },
    {
      key: "Devicereffinding",
      header: "Device ref. finding",
      render: () => renderRadioButtons(),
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
