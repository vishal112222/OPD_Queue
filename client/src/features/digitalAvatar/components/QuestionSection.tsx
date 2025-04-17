import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import styles from "../DigitalAvatar.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import useDigitalAvatar from "../useDigitalAvatar";
import SingleType from "../typeOfQuestion/SingleType";
import MultipleType from "../typeOfQuestion/MultipleType";
import LongAndShortType from "../typeOfQuestion/LongAndShortType";
import FileType from "../typeOfQuestion/FileType";
import { useEffect } from "react";
import axios from "axios";
import { setQuestion } from "../../../redux/DigitalAvatarSlice";

const QuestionSection = () => {
  const { currentQuestion, fetchNextQuestion, dispatch, speakQuestion } =
    useDigitalAvatar();

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8000/api/questionnaires/all-questionnaire",
          {
            withCredentials: true,
          }
        );

        const question = response.data[0].questions[0];

        dispatch(
          setQuestion({
            ...question,
            questionnaireId: response.data[0]._id,
            isEditing: false,
            isDeleted: false,
            currentResponses: [],
            branchingLogic: [],
            formBranchingLogic: [],
            alwaysGoTo: null,
          })
        );

        speakQuestion(question.text);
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
      {(currentQuestion?.type === "short_text" ||
        currentQuestion?.type === "long_text") && <LongAndShortType />}
      {currentQuestion?.type === "file_type" && <FileType />}
      <div className={styles.navigationButtons}>
        <PrimaryButton
          onClick={() => {
            /* Handle Previous */
          }}
          className={styles.prevButton}
          startIcon={<ArrowBackIosNewIcon className={styles.buttonIcon}/>}
          children={"Previous"}
        />

        <PrimaryButton
          onClick={fetchNextQuestion}
          className={styles.nextButton}
          endIcon={<ArrowForwardIosIcon className={styles.buttonIcon}/>}
        >
          Next
        </PrimaryButton>
      </div>
    </div>
  );
};
export default QuestionSection;
