import React, { useEffect } from "react";
import styles from "./QuestionHeader.module.css";
import { Typography } from "@mui/material";
import { ChevronLeft, MessageSquareText } from "lucide-react";
import useDigitalAvatar from "../useDigitalAvatar";
import useAssessor from "../../ProjectLIstForAssessor/useAssessor";
import { openUploadModal } from "../../../redux/DigitalAvatarSlice";

const QuestionHeader: React.FC = () => {
  const {
    selectedAvatar,
    handleAvatarClick,
    handleManualClick,
    isMobile,
    setMobileView,
    dispatch,
    navigate,
    isUploadModalOpen,
  } = useDigitalAvatar();

  useEffect(() => {
    setMobileView(isMobile);
  }, [isMobile]);

  const { project } = useAssessor();

  // selectedQSTNR is also inside useDigitalAvatar
  const { selectedQSTNR } = useDigitalAvatar();

  return (
    <>
      {/* HEADER */}
      <div className={styles.headerContainer}>
        <Typography className={styles.questionText}>
          <ChevronLeft
            onClick={() => navigate(-1)}
            style={{ cursor: "pointer" }}
          />
          {project?.projectName}
        </Typography>
        <Typography className={styles.questionTitle}>
          {selectedQSTNR?.title}
        </Typography>
        {isMobile && (
          <MessageSquareText
            size="1.5rem"
            strokeWidth={2}
            onClick={() => dispatch(openUploadModal())}
            style={{
              cursor: "pointer",
              color: isUploadModalOpen ? "#DB1F42" : "black",
            }}
          />
        )}
      </div>

      {/* AVATAR / MANUAL SWITCH */}
      {!isUploadModalOpen && (
        <div className={styles.ManualAvatarcontainer}>
          <button
            className={`${styles.ManualAvatarbutton} ${
              selectedAvatar === "avatar" ? styles.ManualAvataractive : ""
            }`}
            disabled={selectedQSTNR?.isCompletedAllQuestions}
            onClick={handleAvatarClick}
          >
            Avatar
          </button>

          <button
            className={`${styles.ManualAvatarbutton} ${
              selectedAvatar === "manual" ? styles.ManualAvataractive : ""
            }`}
            disabled={selectedQSTNR?.isCompletedAllQuestions}
            onClick={handleManualClick}
          >
            Manual
          </button>
        </div>
      )}
    </>
  );
};

export default QuestionHeader;
