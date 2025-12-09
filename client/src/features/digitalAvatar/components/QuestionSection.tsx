import { useEffect } from "react";
import styles from "./QuestionSection.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import useDigitalAvatar from "../useDigitalAvatar";
import SingleType from "../typeOfQuestion/SingleType";
import MultipleType from "../typeOfQuestion/MultipleType";
import LongAndShortType from "../typeOfQuestion/LongAndShortType";
import FileType from "../typeOfQuestion/FileType";
import {
  setQuestion,
  setSelectedAvatar,
} from "../../../redux/DigitalAvatarSlice";
import { setReadOnlyViewQuestion } from "../../../redux/projectManagementSlice";
import { ArrowLeft, ArrowRight } from "lucide-react";
import useAssessor from "../../ProjectLIstForAssessor/useAssessor";

const QuestionSection = () => {
  const {
    currentQuestion,
    dispatch,
    selectedQSTNR,
    selectedAvatar,
    setReadOnlyQuestions,
    setIsReadOnlyMode,
    setCurrentQuestionIndex,
    isReadOnlyMode,
    readOnlyQuestions,
    currentQuestionIndex,
    handlePreviousQuestion,
    handleNextQuestion,
    navigate,
    value,
    chatGptResponse,
    userSpeech,
  } = useDigitalAvatar();
  const { selectedProject } = useAssessor();
  console.log("selectedQSTNR", selectedQSTNR);
  useEffect(() => {
    if (selectedQSTNR?.isCompletedAllQuestions && selectedQSTNR.questions) {
      
      setIsReadOnlyMode(true);
      setReadOnlyQuestions(selectedQSTNR.questions);
      setCurrentQuestionIndex(0);
      dispatch(setSelectedAvatar("manual"));
      dispatch(setReadOnlyViewQuestion(selectedQSTNR.questions));

      // Set the first question for display
      if (selectedQSTNR.questions.length > 0) {
        dispatch(setQuestion(selectedQSTNR.questions[0]));
      }
    } else {
      setIsReadOnlyMode(false);
    }
  }, [
    dispatch,
    selectedQSTNR,
    setCurrentQuestionIndex,
    setIsReadOnlyMode,
    setReadOnlyQuestions,
  ]);

  const isPreviousDisabled = isReadOnlyMode ? currentQuestionIndex === 0 : true;

  const isReadOnlyLast =
    isReadOnlyMode &&
    readOnlyQuestions.length > 0 &&
    currentQuestionIndex === readOnlyQuestions.length - 1;

  // Next disabled in normal mode & manual avatar unless user has responded
  const hasAnyResponse =
    (Array.isArray(value) && value.length > 0) ||
    (typeof userSpeech === "string" && userSpeech.trim().length > 0) ||
    (typeof chatGptResponse === "string" && chatGptResponse.trim().length > 0);

  const shouldDisableNext =
    !isReadOnlyMode && selectedAvatar === "manual" && !hasAnyResponse;

  let nextButtonDisabled = false;

  if (!isReadOnlyMode) {
    nextButtonDisabled =
      currentQuestion?.type === "file_type" ? false : shouldDisableNext;
  }

  return (
    <div>
      {/* CENTERED CONTENT SECTION */}
      <div className={styles.centeredContent}>
        <fieldset
          disabled={isReadOnlyMode}
          className={styles.questionCardWrapper}
        >
          {currentQuestion?.type === "single_choice" && <SingleType />}
          {currentQuestion?.type === "multiple_choice" && <MultipleType />}
          {(currentQuestion?.type === "short_text" ||
            currentQuestion?.type === "long_text") && <LongAndShortType />}
          {currentQuestion?.type === "file_type" && <FileType />}
        </fieldset>
        <div className={styles.navigationButtons}>
          <PrimaryButton
            children="Previous"
            className={styles.prevButton}
            onClick={handlePreviousQuestion}
            disabled={isPreviousDisabled}
            startIcon={<ArrowLeft height={"1rem"} />}
          />

          {isReadOnlyLast ? (
            <PrimaryButton
              children="Last"
              className={`${styles.nextButton} ${styles.questionCardWrapper}`}
              onClick={() =>
                selectedProject?.currentAuditStage === "assessment"
                  ? navigate("/landing/assessor-qstnr")
                  : navigate("/landing/aepoc-qstnr")
              }
              endIcon={<ArrowRight height={"1rem"} />}
            />
          ) : (
            <PrimaryButton
              children="Next"
              className={styles.nextButton}
              onClick={handleNextQuestion}
              disabled={nextButtonDisabled}
              endIcon={<ArrowRight height={"1rem"} />}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default QuestionSection;
