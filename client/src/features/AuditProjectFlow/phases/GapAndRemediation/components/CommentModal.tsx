import { X } from "lucide-react";
import styles from "./styles/GapManagementComponent.module.css";
interface CommentModalProps {
  selectedComment: string;
  setOpenCommentModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const CommentModal: React.FC<CommentModalProps> = ({ selectedComment, setOpenCommentModal }) => {
    
  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalBox}>
        <div className={styles.modalHeader}>
          <h3>Resolution Comment</h3>
          <X onClick={() => setOpenCommentModal(false)} />
        </div>

        <div className={styles.fullTextModal}>{selectedComment}</div>   

        <div className={styles.modalFooter}>
          <button onClick={() => setOpenCommentModal(false)}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default CommentModal;