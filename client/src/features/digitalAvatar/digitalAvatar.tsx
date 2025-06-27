import { useEffect, useState } from "react";
import ApiResponseSection from "./components/ApiResponseSection";
import QuestionSection from "./components/QuestionSection";
import styles from "./DigitalAvatar.module.css";
import useDigitalAvatar from "./useDigitalAvatar";
import ThankYouPage from "../../common/component/ThankYouPage";
import useAssessor from "../ProjectLIstForAssessor/useAssessor";

const DigitalAvatar = () => {
  const { isMobile, mobileView, setMobileView } = useDigitalAvatar();
  const {handleSubmit} = useAssessor();
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    setMobileView(isMobile);
  }, [isMobile]);

  if (isSubmitted) return <ThankYouPage />;

  return (
    <div className={styles.digitalAvatarcontainer}>
      {!mobileView && (
        <div className={styles.questionSection}>
          <QuestionSection onSubmit={() => {setIsSubmitted(true) ;handleSubmit()}} />
        </div>
      )}
      <div className={styles.apiResponseSection}>
        <ApiResponseSection />
      </div>
    </div>
  );
};

export default DigitalAvatar;
