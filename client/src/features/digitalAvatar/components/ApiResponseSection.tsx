import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import styles from "../DigitalAvatar.module.css";
import MicIcon from "@mui/icons-material/Mic";
import UserRecorder from "./UserRecorder";
import { useEffect, useState } from "react";
import useDigitalAvatar from "../useDigitalAvatar";
const ApiResponseSection = () => {
  const isPlayingIcon = false;
  const {
    fetchQuestion,
    userSpeech,
    setUserSpeech,
    chatGptResponse,
    setChatGptResponse,
    classifyIntent,
  } = useDigitalAvatar();
  useEffect(() => {
    if (userSpeech) {
      setChatGptResponse(userSpeech);
      fetchQuestion();
    }
  }, [userSpeech]);
  useEffect(() => {
    if (userSpeech !== "") {
      const requestdata = {
        question: "What kind of business do you have?",
        responsetype: "single_choice",
        possible_responses: ["online", "Merchant"],
        user_comment: "online",
        additional_knowledge: "",
        question_explaination: "",
        chatHistory: [],
      };
      console.log(requestdata);
      classifyIntent(requestdata);
    }
  },[userSpeech]);
  return (
    <div className={styles.apiResponseSectionContainer}>
      {/* Top Section */}
      <div className={styles.apiResponsetopSection}>
        <div className={styles.imageContainer}>
          <div className={styles.circleEffect}></div>
          <img
            width={"70%"}
            src="/Images/DaIcon.png"
            alt="dscs"
            className={styles.daIcon}
          />
        </div>
        <div className={styles.playButton}>
          {isPlayingIcon ? <PauseIcon /> : <PlayArrowIcon />}
        </div>
        <p className={styles.apiResponseText}>
          {chatGptResponse || "Your response will appear here..."}
        </p>
      </div>

      {/* Bottom Section */}
      <div className={styles.apiResponsebottomSection}>
        <p className={styles.userResponseText}>
          {userSpeech || "Your speech will appear here..."}
        </p>
        <div className={styles.micButtonContainer}>
          <div className={styles.animatedCircle}></div>
          <UserRecorder onTextCaptured={setUserSpeech} />
          <button className={styles.micButton}>
            <MicIcon className={styles.micIcon} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApiResponseSection;
