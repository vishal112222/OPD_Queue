import { Typography } from "@mui/material";
import { MessageSquareText, Send } from "lucide-react";
import styles from "./ChatTranscript.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import useDigitalAvatar from "../useDigitalAvatar";
import { useEffect, useRef } from "react";

const ChatTranscript = () => {
  const { cleanedChat } = useDigitalAvatar();
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // 🔥 Auto-scroll to bottom when a new message arrives
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [cleanedChat]);

  return (
    <>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.iconWrapper}>
            <MessageSquareText size={20} color="white" strokeWidth={2.2} />
          </div>

          <Typography className={styles.headerTitle}>
            Chat Transcript
          </Typography>

          <div className={styles.toggleWrapper}>
            <button className={`${styles.toggleBtn} ${styles.active}`}>
              Current
            </button>
            <button className={styles.toggleBtn}>All</button>
          </div>
        </div>

        {/* Chat Body */}
        <div className={styles.chatBodyScrollable}>
          {cleanedChat.map((msg, index) =>
            msg.speaker === "assistant" ? (
              <div key={index} className={styles.msgRowLeft}>
                <img src="/Images/DaIcon.png" className={styles.avatar} />
                <div className={styles.questionBubble}>{msg.text}</div>
              </div>
            ) : (
              <div key={index} className={styles.msgRowRight}>
                <div className={styles.replyBubble}>{msg.text}</div>
              </div>
            )
          )}
          {/* <div ref={chatEndRef}></div> */}
        </div>
      </div>

      {/* Footer */}
      <div className={styles.btnContainer}>
        <PrimaryButton
          children="Get Transcript in your inbox"
          endIcon={<Send size={16} />}
        />
      </div>
    </>
  );
};

export default ChatTranscript;
