import { useEffect } from "react";
import ApiResponseSection from "./components/ApiResponseSection";
import QuestionSection from "./components/QuestionSection";
import styles from "./DigitalAvatar.module.css";
import useDigitalAvatar from "./useDigitalAvatar";
const DigitalAvatar = () => {

  const {
    isMobile,
    mobileView,
    setMobileView,
  } 
= useDigitalAvatar();

    useEffect(() => {
      setMobileView(isMobile);
    }, [isMobile]);
  return (
    <div className={styles.digitalAvatarcontainer}>
      {!mobileView &&(
      <div className={styles.questionSection}><QuestionSection /></div>
      )
    }
    <div className={styles.apiResponseSection}><ApiResponseSection /></div>
    </div>
  );
};

export default digitalAvatar;
/**
 * domain event->core-> 
 */