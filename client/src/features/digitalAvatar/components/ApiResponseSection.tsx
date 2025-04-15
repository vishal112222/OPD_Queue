import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import styles from "../DigitalAvatar.module.css";
import MicIcon from "@mui/icons-material/Mic";
import UserRecorder from "./UserRecorder";
import { useEffect } from "react";
import useDigitalAvatar from "../useDigitalAvatar";
import ChatIcon from "@mui/icons-material/Chat";
const ApiResponseSection = () => {
  const {
    userSpeech,
    setUserSpeech,
    chatGptResponse,
    OpenAiResponse,
    isPlayingIcon,
    setIsPlayingIcon,
    isChatOpen,
    setIsChatOpen,
  } = useDigitalAvatar();

  const toggleChatWindow = () => {
    setIsChatOpen(!isChatOpen);
  };

  useEffect(() => {
    OpenAiResponse();
  }, [userSpeech]);

  return (
    <div className={styles.apiResponseSectionContainer}>
      {/* Top Section */}
      <div className={styles.apiResponsetopSection}>
        <div className={styles.imageContainer}>
          <div className={isPlayingIcon ? styles.circleEffect : ""}></div>
          <img
            width={"70%"}
            src="/Images/DaIcon.png"
            alt="dscs"
            className={styles.daIcon}
          />
        </div>
        <div
          className={styles.playButton}
          onClick={() => setIsPlayingIcon(!isPlayingIcon)}
        >
          {isPlayingIcon ? <PauseIcon /> : <PlayArrowIcon />}
        </div>
        <p className={styles.apiResponseText}>
          {chatGptResponse || "OpenAI's response will appear here..."}
        </p>
      </div>

      {/* Bottom Section */}
      <div className={styles.apiResponsebottomSection}>
        <p className={styles.userResponseText}>
          {userSpeech || "Your speech will appear here..."}
        </p>
        <div className={styles.micButtonContainer}>
          <div className={styles.animatedCircle}></div>
          {/* <UserRecorder onTextCaptured={setUserSpeech} /> */}
          <button className={styles.micButton}>
            <MicIcon className={styles.micIcon} />
          </button>
        </div>
      </div>

      {/* chat component */}
      <div className={styles.chatIconWrapper} onClick={toggleChatWindow}>
        <ChatIcon className={styles.chatIcon} />
      </div>
      {isChatOpen && (
        <div className={styles.ChatWindow} style={{}}>
          <div className={styles.chatHeader}>
            <h5 style={{ margin: 0 }}>Chat Transcript</h5>
          </div>
          <div>
            <div className={styles.chatBody}></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApiResponseSection;
