import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import styles from "../DigitalAvatar.module.css";
import MicIcon from "@mui/icons-material/Mic";
import UserRecorder from "./UserRecorder";
import { useEffect} from "react";
import useDigitalAvatar from "../useDigitalAvatar";
import ChatIcon from "@mui/icons-material/Chat";
import QuestionSection from "./QuestionSection";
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
    mobileView,
    isMobile,
    setMobileView,
  } = useDigitalAvatar();

  const toggleChatWindow = () => {
    setIsChatOpen(!isChatOpen);
  };

  useEffect(() => {
    OpenAiResponse();
  }, [userSpeech]);

  useEffect(() => {
    setMobileView(isMobile);
  }, [isMobile]);

  return (
    <div className={styles.apiResponseSectionContainer}>
      {/* Top Section */}
      <div className={styles.apiResponsetopSection}>
        <div className={styles.imageContainer}>
          <div className={isPlayingIcon ? styles.circleEffect2 : ""}></div>
          <div className={isPlayingIcon ? styles.circleEffect3: ""}></div>
          <div className={isPlayingIcon ? styles.circleEffect4 : ""}></div>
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
          {chatGptResponse || "Your speech will appear here...Your speech will appear here...Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatibus cum autem amet, voluptatem non recusandae corrupti repellendus officia id possimus tempore eaque dicta incidunt sint ab fugiat! Odio, explicabo deleniti!"}
        </p>

        {
          mobileView &&(
            
      <div className={styles.questionSection}><QuestionSection /></div>
          )
}
      </div>
        

      {/* Bottom Section */}
      <div className={styles.apiResponsebottomSection}>
        <p className={styles.userResponseText}>
          {userSpeech || "Your speech will appear here...Your speech will appear here...Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatibus cum autem amet, voluptatem non recusandae corrupti repellendus officia id possimus tempore eaque dicta incidunt sint ab fugiat! Odio, explicabo deleniti!"}
        </p>
        <div className={styles.micButtonContainer}>
          <div className={styles.animatedCircle}></div>
          <div className={styles.animatedCircle1}></div>
          <UserRecorder onTextCaptured={setUserSpeech} />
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
