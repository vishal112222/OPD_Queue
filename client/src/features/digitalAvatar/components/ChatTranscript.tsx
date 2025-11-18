import { Typography } from "@mui/material";
import { MessageSquareText, Send } from "lucide-react";
import styles from "./ChatTranscript.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";

const ChatTranscript = () => {
  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <MessageSquareText size={20} color="white" strokeWidth={2.2} />
        </div>

        <Typography className={styles.headerTitle}>Chat Transcript</Typography>

        <div className={styles.toggleWrapper}>
          <button className={`${styles.toggleBtn} ${styles.active}`}>
            Current
          </button>
          <button className={styles.toggleBtn}>All</button>
        </div>
      </div>

      {/* Chat Body */}
      <div className={styles.chatBody}>
        {/* Question Message */}
        <div className={styles.msgRowLeft}>
          <img
            src="/Images/DaIcon.png"
            alt="avatar"
            className={styles.avatar}
          />
          <div className={styles.questionBubble}>
            2. What is the preferred Payment Mode?
          </div>
        </div>

        {/* User reply bubble */}
        <div className={styles.msgRowRight}>
          <div className={styles.replyBubble}>What are payment modes?</div>
        </div>
      </div>

      {/* Footer Button */}

      <div className={styles.btnContainer}>
        <PrimaryButton className={styles.Transcriptbtn}>
          <div className={styles.sendText}>
            Get Transcript in your inbox <Send className={styles.iconTrans} />
          </div>
        </PrimaryButton>
      </div>
    </div>
  );
};

export default ChatTranscript;
