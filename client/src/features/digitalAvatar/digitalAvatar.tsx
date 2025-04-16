import ApiResponseSection from "./components/ApiResponseSection";
import QuestionSection from "./components/QuestionSection";
import styles from "./DigitalAvatar.module.css";
const digitalAvatar = () => {
  return (
    <div className={styles.digitalAvatarcontainer}>
      <div className={styles.questionSection}><QuestionSection /></div>
      <div className={styles.apiResponseSection}><ApiResponseSection /></div>
    </div>
  );
};

export default digitalAvatar;
/**
 * domain event->core-> 
 */