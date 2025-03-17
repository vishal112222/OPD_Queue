import { useDispatch, useSelector } from "react-redux";
import style from "./AssessmentComponents.module.css";
import OpenInFullIcon from "@mui/icons-material/OpenInFull";
import { Box, Button, Typography } from "@mui/material";
import Evidence from "./Evidence";
import {
  toggleExpandablePanel,
  setSelectedExpandableButton,
  selectExpandablePanelState,
} from "../../../../../redux/assessmentSlice";

const ExpandablePanel = () => {
  const dispatch = useDispatch();
  const { height, isExpanded, selectedButton } = useSelector(
    selectExpandablePanelState
  );

  const toggleHeight = () => {
    dispatch(toggleExpandablePanel());
  };

  const handleButtonSelect = (buttonName: string) => {
    dispatch(setSelectedExpandableButton(buttonName));
  };

  const renderContent = () => {
    switch (selectedButton) {
      case "Evidence":
        return (
          <Box>
            <Typography variant="h6" className={style.heading}>
              Evidences
            </Typography>
            <Typography variant="body2" className={style.subText}>
              The following evidences have been accumulated.
            </Typography>
            <Evidence />
          </Box>
        );
      case "QSA Comment":
        return (
          <Box>
            <Typography variant="h6" className={style.heading}>
              QSA Comments
            </Typography>
            <Typography variant="body2" className={style.subText}>
              Comments by QSA will be displayed here.
            </Typography>
          </Box>
        );
      case "Message History":
        return (
          <Box>
            <Typography variant="h6" className={style.heading}>
              Message History
            </Typography>
            <Typography variant="body2" className={style.subText}>
              The message history will be shown here.
            </Typography>
          </Box>
        );
      case "All assessment Questions":
        return (
          <Box>
            <Typography variant="h6" className={style.heading}>
              All assessment Questions
            </Typography>
            <Typography variant="body2" className={style.subText}>
              The respective all assessment questions will be displayed here.
            </Typography>
          </Box>
        );
      default:
        return null;
    }
  };

  return (
    <div className={isExpanded ? style.expandablePanel : style.collapsedPanel} 
    style={{ height: `${height}px` }}
    >
      <div className={style.panelHeader}>
        <Button
          variant="outlined"
          className={`${style.button} ${
            selectedButton === "Evidence" ? style.active : ""
          }`}
          onClick={() => handleButtonSelect("Evidence")}
        >
          Evidence
        </Button>
        <Button
          className={`${style.button} ${
            selectedButton === "QSA Comment" ? style.active : ""
          }`}
          onClick={() => handleButtonSelect("QSA Comment")}
        >
          QSA Comment
        </Button>
        <Button
          className={`${style.button} ${
            selectedButton === "Message History" ? style.active : ""
          }`}
          onClick={() => handleButtonSelect("Message History")}
        >
          Message History
        </Button>
        <Button
          className={`${style.button} ${
            selectedButton === "All assessment Questions" ? style.active : ""
          }`}
          onClick={() => handleButtonSelect("All assessment Questions")}
        >
          All assessment Questions
        </Button>
        <OpenInFullIcon
          className={style.expandIcon}
          onClick={toggleHeight}
          titleAccess={isExpanded ? "Collapse Panel" : "Expand Panel"}
        />
      </div>
      <div className={style.panelContent}>{renderContent()}</div>
    </div>
  );
};

export default ExpandablePanel;
