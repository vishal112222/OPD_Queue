import { useEffect, useState } from "react";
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
import { Typography } from "@mui/material";
import useAssessor from "../../ProjectLIstForAssessor/useAssessor";

const QuestionSection = () => {
  const { currentQuestion, fetchNextQuestion, dispatch, speakQuestion } =
    useDigitalAvatar();
  const { project } = useAssessor();
  const selectedQSTNR = useAppSelector(
    (state: RootState) => state.projectManagement.selectedQstnr
  );
  const [selected, setSelected] = useState<"avatar" | "manual">("avatar");

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        const questions = selectedQSTNR?.questions;
        const currentQuestionTracker = selectedQSTNR?.currentQuestionTracker;

        if (questions && questions.length > 0) {
          let question;

          if (currentQuestionTracker) {
            question = questions.find((q) => q._id === currentQuestionTracker);
          }

          if (!question) {
            question = questions[0];
          }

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
      <Typography
        variant="h3"
        className={styles.questionText}
        sx={{ mt: 2, mb: 2 }}
      >
        {project?.projectName}
      </Typography>

      <div className={styles.ManualAvatarcontainer}>
        <button
          className={`${styles.ManualAvatarbutton} ${
            selected === "avatar" ? styles.ManualAvataractive : ""
          }`}
          onClick={() => setSelected("avatar")}
        >
          Avatar
        </button>
        <button
          className={`${styles.ManualAvatarbutton} ${
            selected === "manual" ? styles.ManualAvataractive : ""
          }`}
          onClick={() => setSelected("manual")}
        >
          Manual
        </button>
      </div>
      {currentQuestion?.type === "single_choice" && <SingleType />}
      {currentQuestion?.type === "multiple_choice" && <MultipleType />}
      {(currentQuestion?.type === "short_text" ||
        currentQuestion?.type === "long_text") && <LongAndShortType />}
      {currentQuestion?.type === "file_type" && <FileType />}

      <div className={styles.navigationButtons}>
        <PrimaryButton
          className={styles.prevButton}
          startIcon={<ArrowBackIosNewIcon className={styles.buttonIcon} />}
        >
          Previous
        </PrimaryButton>
        <PrimaryButton
          className={styles.nextButton}
          endIcon={<ArrowForwardIosIcon className={styles.buttonIcon} />}
          onClick={fetchNextQuestion}
        >
          Next
        </PrimaryButton>
      </div>
    </div>
  );
};

export default QuestionSection;
