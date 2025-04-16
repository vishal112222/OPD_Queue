import {
  Card,
  CardContent,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography,
} from "@mui/material";
import useDigitalAvatar from "../useDigitalAvatar";
import styles from "../DigitalAvatar.module.css";
import { useEffect } from "react";
const SingleType = () => {
  const {
    currentQuestion,
    value,
    handleChange,
    chatGptResponse,
    dispatch,
    setResponses,
  } = useDigitalAvatar();

  useEffect(() => {
    if (currentQuestion?.choices && chatGptResponse) {
      const normalize = (text: string) =>
        text
          .toLowerCase()
          .replace(/[^\w\s]|_/g, "")
          .trim();

      const normalizedResponse = normalize(chatGptResponse);

      const match = currentQuestion.choices.find((choice) => {
        const normalizedChoice = normalize(choice.value);
        return normalizedChoice === normalizedResponse;
      });

      console.log("Match found:", match);

      if (match !== undefined) {
        dispatch(setResponses([match.value]));
      }
    }
  }, [chatGptResponse]);

  return (
    <Card className={styles.qstnCard}>
      <CardContent className={styles.cardContent}>
        <Typography
          variant="h3"
          component="div"
          className={styles.questionText}
        >
          {currentQuestion?.text || "Loading..."}
        </Typography>

        <FormControl component="fieldset" className={styles.formControl}>
          <RadioGroup
            aria-label="antivirus-subscription"
            name="antivirus-subscription"
            value={value}
            onChange={handleChange}
          >
            {currentQuestion &&
              currentQuestion?.choices?.map((option, index) => (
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
  );
};

export default SingleType;
