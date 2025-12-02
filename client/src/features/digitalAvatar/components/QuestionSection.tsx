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
    // extra values used for validation
    value,
    chatGptResponse,
    userSpeech,
  } = useDigitalAvatar();

  useEffect(() => {
    if (selectedQSTNR?.isCompletedAllQuestions && selectedQSTNR.questions) {
      // Set read-only mode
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
  const isNextDisabled = isReadOnlyMode
    ? currentQuestionIndex === readOnlyQuestions.length - 1
    : false;
  const isReadOnlyAtEnd =
    isReadOnlyMode &&
    readOnlyQuestions.length > 0 &&
    currentQuestionIndex === readOnlyQuestions.length - 1;

  const hasAnyResponse =
    (Array.isArray(value) && value.length > 0) ||
    (typeof userSpeech === "string" && userSpeech.trim().length > 0) ||
    (typeof chatGptResponse === "string" && chatGptResponse.trim().length > 0);

  const shouldDisableNext =
    !isReadOnlyMode && selectedAvatar === "manual" && !hasAnyResponse;

  // NEXT button logic
  let nextButtonDisabled;

  if (isReadOnlyMode) {
    nextButtonDisabled = isNextDisabled;
  } else {
    if (currentQuestion?.type === "file_type") {
      // ⭐ Always enable for file upload questions
      nextButtonDisabled = false;
    } else {
      nextButtonDisabled = shouldDisableNext;
    }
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
          <div className={styles.navigationButtons}>
            <PrimaryButton
              className={styles.prevButton}
              onClick={handlePreviousQuestion}
              disabled={isPreviousDisabled}
            >
              <ArrowLeft height={"1rem"} /> Previous
            </PrimaryButton>

            {isReadOnlyAtEnd ? (
              <PrimaryButton
                className={styles.nextButton}
                onClick={() => navigate("/landing/assessor-qstnr")}
              >
                <ArrowLeft height={"1rem"} /> Last
              </PrimaryButton>
            ) : (
              <PrimaryButton
                className={styles.nextButton}
                onClick={handleNextQuestion}
                disabled={nextButtonDisabled}
              >
                Next <ArrowRight height={"1rem"} />
              </PrimaryButton>
            )}
          </div>
        </fieldset>
      </div>
    </div>
  );
};

export default QuestionSection;
