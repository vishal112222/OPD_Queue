import {
  Card,
  CardContent,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
} from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import styles from "../DigitalAvatar.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import useDigitalAvatar from "../useDigitalAvatar";

const QuestionSection = () => {
  const { question, value, handleChange, fetchQuestion } = useDigitalAvatar();

  return (
    <div>
      <Card className={styles.qstnCard}>
        <CardContent className={styles.cardContent}>
          <Typography
            variant="h3"
            component="div"
            className={styles.questionText}
          >
            {question.text || "Loading..."}
          </Typography>

          <FormControl component="fieldset" className={styles.formControl}>
            
            <RadioGroup
              aria-label="antivirus-subscription"
              name="antivirus-subscription"
              value={value}
              onChange={handleChange}
            >
              {question && question?.choices?.map((option,index) => (
                
              <FormControlLabel
                key={index}
                className={styles.radioOption}
                value={option.value}
                control={<Radio className={styles.radioButton} />}
                label={option.value}
              />
              ))}

            </RadioGroup>
          </FormControl>
        </CardContent>
      </Card>

      <div className={styles.navigationButtons}>
        <PrimaryButton
          onClick={() => {
            /* Handle Previous */
          }}
          className={styles.prevButton}
          startIcon={<ArrowBackIosNewIcon />}
        >
          Previous
        </PrimaryButton>

        <PrimaryButton
          onClick={fetchQuestion}
          className={styles.nextButton}
          endIcon={<ArrowForwardIosIcon />}
        >
          Next
        </PrimaryButton>
      </div>
    </div>
  );
};
export default QuestionSection;
