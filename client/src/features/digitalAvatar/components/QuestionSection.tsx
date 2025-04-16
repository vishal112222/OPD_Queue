import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import styles from "../DigitalAvatar.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import useDigitalAvatar from "../useDigitalAvatar";
import SingleType from "../typeOfQuestion/SingleType";
import MultipleType from "../typeOfQuestion/MultipleType";
import LongAndShortType from "../typeOfQuestion/LongAndShortType";
import FileType from "../typeOfQuestion/FileType";

const QuestionSection = () => {
  const { question, fetchNextQuestion } = useDigitalAvatar();
  
  return (
    <div>
      {question?.type === "single_choice" && <SingleType />}
      {question?.type === "multiple_choice" && <MultipleType />}
      {(question?.type === "short_text" || question?.type === "long_text" )
       && <LongAndShortType />}
      {question?.type === "file_type" && <FileType />}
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
