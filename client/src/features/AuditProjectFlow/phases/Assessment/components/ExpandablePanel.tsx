import { useState } from "react";
import style from "./AssessmentComponents.module.css";
import OpenInFullIcon from "@mui/icons-material/OpenInFull";
import { Box, Button, Typography } from "@mui/material";
import Evidence from "./Evidence";

const ExpandablePanel = () => {
  const [height, setHeight] = useState(250);
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedButton, setSelectedButton] = useState("Details");

  const toggleHeight = () => {
    setHeight(isExpanded ? 250 : (window.innerHeight * 3) / 4);
    setIsExpanded(!isExpanded);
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
    <div
      className={style.expandablePanel}
      style={{ height: `${height}px` }}
    >
      <div className={style.panelHeader}>
        <Button
          variant="outlined"
          className={`${style.button} ${selectedButton === "Evidence" ? style.active : ""}`}
          onClick={() => setSelectedButton("Evidence")}
        >
          Evidence
        </Button>
        <Button
          className={`${style.button} ${selectedButton === "QSA Comment" ? style.active : ""}`}
          onClick={() => setSelectedButton("QSA Comment")}
        >
          QSA Comment
        </Button>
        <Button
          className={`${style.button} ${selectedButton === "Message History" ? style.active : ""}`}
          onClick={() => setSelectedButton("Message History")}
        >
          Message History
        </Button>
        <Button
          className={`${style.button} ${selectedButton === "All assessment Questions" ? style.active : ""}`}
          onClick={() => setSelectedButton("All assessment Questions")}
        >
          All assessment Questions
        </Button>
        <OpenInFullIcon
          className={style.expandIcon}
          onClick={toggleHeight}
          title={isExpanded ? "Collapse Panel" : "Expand Panel"}
        />
      </div>
      <div className={style.panelContent}>{renderContent()}</div>
    </div>
  );
};

export default ExpandablePanel;
