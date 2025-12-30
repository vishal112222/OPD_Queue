import { useEffect } from "react";
import styles from "./DigitalAvatar.module.css";
import useDigitalAvatar from "./useDigitalAvatar";
import ChatTranscript from "./components/ChatTranscript";
import MicIcon from "@mui/icons-material/Mic";
import QuestionHeader from "./components/QuestionHeader";
import Livekit from "./components/Livekit";
import { CircularProgress } from "@mui/material";
import QuestionSection from "./components/QuestionSection";
import { resetExample } from "../../redux/DigitalAvatarSlice";

const DigitalAvatar: React.FC = () => {
  const {
    userSpeech,
    chatGptResponse,
    mobileView,
    isMobile,
    setMobileView,
    isRecording,
    navigate,
    questionsCompleted,
    isUploadModalOpen,
    selectedAvatar,
    fetchQuestion,
    isQuestionLoading,
    dispatch,
  } = useDigitalAvatar();

  useEffect(() => {
    if (questionsCompleted) {
      navigate("/landing/pending-evidences");
    }
  }, [questionsCompleted, navigate]);

  useEffect(() => {
    setMobileView(isMobile);
  }, [isMobile]);

  useEffect(() => {
    if (selectedAvatar === "manual") {
      fetchQuestion();
    }
  }, [selectedAvatar]);
  
 useEffect(() => {
    return () => {
      dispatch(resetExample());
    };
  }, [dispatch]);
  return (
    <div className={styles.DigitalAvatar}>
      {selectedAvatar === "avatar" && isQuestionLoading && (
        <div className={styles.fullScreenLoader}>
          <div className={styles.fullScreenLoaderContent}>
            <CircularProgress
              size={40}
              className={styles.fullScreenLoaderFull}
            />
            <div className={styles.fullScreenLoaderText}>
              Loading questions...
            </div>
          </div>
        </div>
      )}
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

            {!mobileView && (
              <p className={styles.apiResponseText}>
                {chatGptResponse || "Chatgpt's response..."}
              </p>
            )}
          </div>
        )}

        <div className={styles.questionSection}>
          <QuestionSection />
        </div>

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
              {selectedAvatar === "avatar" && <Livekit />}
              <button className={styles.micButton}>
                <MicIcon className={styles.micIcon} />
              </button>
            </div>
          </div>
        )}
        {isUploadModalOpen && isMobile && (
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

              {selectedAvatar === "avatar" && <Livekit />}

              <button className={styles.micButton}>
                <MicIcon className={styles.micIcon} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3 part */}
      {!isMobile && (
        <div className={styles.ChatSection}>
          <ChatTranscript />
        </div>
      )}
    </div>
  );
};

export default DigitalAvatar;
