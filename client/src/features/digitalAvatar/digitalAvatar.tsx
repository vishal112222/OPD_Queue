import { useEffect } from "react";
import QuestionSection from "./components/QuestionSection";
import styles from "./DigitalAvatar.module.css";
import useDigitalAvatar from "./useDigitalAvatar";
import ChatTranscript from "./components/ChatTranscript";
import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import MicIcon from "@mui/icons-material/Mic";
import UserRecorder from "./components/UserRecorder";
import QuestionHeader from "./components/QuestionHeader";

const DigitalAvatar: React.FC = () => {
  const {
    userSpeech,
    setUserSpeech,
    chatGptResponse,
    OpenAiResponse,
    mobileView,
    isMobile,
    setMobileView,
    recorderRef,
    handlePlayPauseClick,
    isRecording,
    selectedQSTNR,
    navigate,
    questionsCompleted,
    isUploadModalOpen,
  } = useDigitalAvatar();

  useEffect(() => {
    if (userSpeech !== "") {
      OpenAiResponse();
    }
  }, [userSpeech]);

  useEffect(() => {
    if (questionsCompleted) {
      navigate("/landing/pending-evidences-assessor");
    }
  }, [questionsCompleted, navigate]);

  useEffect(() => {
    setMobileView(isMobile);
  }, [isMobile]);
  return (
    <div className={styles.DigitalAvatar}>
      {/* first part  */}
      <div className={styles.Section}>
        <QuestionHeader />
        {!isUploadModalOpen && isMobile && (
          <div className={styles.apiResponsetopSection}>
            <div className={styles.imageContainer}>
              <div className={isRecording ? styles.circleEffect2 : ""}></div>
              <div className={isRecording ? styles.circleEffect3 : ""}></div>
              <div className={isRecording ? styles.circleEffect4 : ""}></div>
              <img
                width={"50%"}
                src="/Images/DaIcon.png"
                alt="dscs"
                className={styles.daIcon}
              />
            </div>
            <div
              className={`${styles.playButton} ${
                selectedQSTNR?.isCompletedAllQuestions
                  ? styles.disabledPlayButton
                  : ""
              }`}
              onClick={
                selectedQSTNR?.isCompletedAllQuestions
                  ? undefined
                  : handlePlayPauseClick
              }
            >
              {isRecording ? <PauseIcon /> : <PlayArrowIcon />}
            </div>

            {!mobileView && (
              <p className={styles.apiResponseText}>
                {chatGptResponse || "Chatgpt's response..."}
              </p>
            )}
          </div>
        )}
        {!isUploadModalOpen && (
          <div className={styles.questionSection}>
            <QuestionSection />
          </div>
        )}
        {!isUploadModalOpen && isMobile && (
          <div className={styles.apiResponsebottomSection}>
            <p className={styles.userResponseText}>
              {userSpeech || "Your speech will appear here..."}
            </p>
            <div className={styles.micButtonContainer}>
              {isRecording && (
                <>
                  <div className={styles.animatedCircle}></div>
                  <div className={styles.animatedCircle1}></div>
                </>
              )}
              <UserRecorder
                onTextCaptured={setUserSpeech}
                ref={recorderRef}
                isRecording={isRecording}
              />
              <button className={styles.micButton}>
                <MicIcon className={styles.micIcon} />
              </button>
            </div>
          </div>
        )}
        {isUploadModalOpen &&  isMobile && (
          <div className={styles.Section}>
            <ChatTranscript />
          </div>
        )}
      </div>
      {/* second part */}

      <div className={styles.MiddleSection}>
        <div className={styles.apiResponseSectionContainer}>
          {/* Top Section */}
          {!mobileView && (
            <div className={styles.apiResponsetopSection}>
              <div className={styles.imageContainer}>
                <div className={isRecording ? styles.circleEffect2 : ""}></div>
                <div className={isRecording ? styles.circleEffect3 : ""}></div>
                <div className={isRecording ? styles.circleEffect4 : ""}></div>
                <img
                  width={"70%"}
                  src="/Images/DaIcon.png"
                  alt="dscs"
                  className={styles.daIcon}
                />
              </div>
              <div
                className={`${styles.playButton} ${
                  selectedQSTNR?.isCompletedAllQuestions
                    ? styles.disabledPlayButton
                    : ""
                }`}
                onClick={
                  selectedQSTNR?.isCompletedAllQuestions
                    ? undefined
                    : handlePlayPauseClick
                }
              >
                {isRecording ? <PauseIcon /> : <PlayArrowIcon />}
              </div>

              {!mobileView && (
                <p className={styles.apiResponseText}>
                  {chatGptResponse || "Chatgpt's response..."}
                </p>
              )}
            </div>
          )}

          {/* Bottom Section */}
          <div className={styles.apiResponsebottomSection}>
            <p className={styles.userResponseText}>
              {userSpeech || "Your speech will appear here..."}
            </p>
            <div className={styles.micButtonContainer}>
              {isRecording && (
                <>
                  <div className={styles.animatedCircle}></div>
                  <div className={styles.animatedCircle1}></div>
                </>
              )}
              <UserRecorder
                onTextCaptured={setUserSpeech}
                ref={recorderRef}
                isRecording={isRecording}
              />
              <button className={styles.micButton}>
                <MicIcon className={styles.micIcon} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3 part */}
      {!isMobile && (
        <div className={styles.Section}>
          <ChatTranscript />
        </div>
      )}
    </div>
  );
};

export default DigitalAvatar;
