import { useEffect } from "react";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import styles from "../DigitalAvatar.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import useDigitalAvatar from "../useDigitalAvatar";
import SingleType from "../typeOfQuestion/SingleType";
import MultipleType from "../typeOfQuestion/MultipleType";
import LongAndShortType from "../typeOfQuestion/LongAndShortType";
import FileType from "../typeOfQuestion/FileType";
import { setQuestion } from "../../../redux/DigitalAvatarSlice";
import { RootState, useAppSelector } from "../../../redux/store";

const QuestionSection = ({ onSubmit }: { onSubmit: () => void }) => {
  const { currentQuestion, fetchNextQuestion, dispatch, speakQuestion } = useDigitalAvatar();
  const selectedQSTNR = useAppSelector((state: RootState) => state.projectManagement.selectedQstnr);

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        const questions = selectedQSTNR?.questions;
        if (questions && questions.length > 0) {
          const question = questions[0];
          dispatch(setQuestion(question));
          speakQuestion(question.text);
        }
      } catch (error) {
        console.error("Error fetching question:", error);
      }
    };

    fetchQuestion();
  }, []);

  return (
    <div>
      {currentQuestion?.type === "single_choice" && <SingleType />}
      {currentQuestion?.type === "multiple_choice" && <MultipleType />}
      {(currentQuestion?.type === "short_text" || currentQuestion?.type === "long_text") && <LongAndShortType />}
      {currentQuestion?.type === "file_type" && <FileType />}

      <div className={styles.navigationButtons}>
        {(currentQuestion?.alwaysGoTo === "" || currentQuestion?.alwaysGoTo === null) && (currentQuestion?.branchingLogic === null || currentQuestion?.branchingLogic?.length === 0) ? (
          <PrimaryButton className={styles.submitButton} onClick={onSubmit}>
            Submit
          </PrimaryButton>
        ) : (
          <>
            <PrimaryButton className={styles.prevButton} startIcon={<ArrowBackIosNewIcon className={styles.buttonIcon} />}>
              Previous
            </PrimaryButton>
            <PrimaryButton className={styles.nextButton} endIcon={<ArrowForwardIosIcon className={styles.buttonIcon} />} onClick={fetchNextQuestion}>
              Next
            </PrimaryButton>
          </>
        )}
      </div>
    </div>
  );
};

export default QuestionSection;

