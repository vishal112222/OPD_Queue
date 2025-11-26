import {
  Card,
  CardContent,
  Checkbox,
  FormControl,
  FormControlLabel,
  Typography,
  FormGroup,
} from "@mui/material";
import useDigitalAvatar from "../useDigitalAvatar";
import styles from "../DigitalAvatar.module.css";
import { useEffect } from "react";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const MultipleType = () => {
  const {
    currentQuestion,
    value,
    handleMultipleChange,
    dispatch,
    setResponses,
    chatGptResponse,
    isRecording,
  } = useDigitalAvatar();

  useEffect(() => {
    if (currentQuestion?.choices && chatGptResponse) {
      console.log("ChatGPT Response for MultipleType:", chatGptResponse);
      const normalize = (text: string) =>
        text
          .toLowerCase()
          .replace(/[^\w\s]|_/g, "")
          .trim();

      const responseValues = chatGptResponse
        .split(",")
        .map((val) => normalize(val));

      const matched = currentQuestion.choices
        .filter((choice) => responseValues.includes(normalize(choice.value)))
        .map((match) => match.value);
        console.log("Matched values from ChatGPT response:", matched);
      if (matched.length > 0) {
        dispatch(setResponses(matched));
      }
    }
  }, [chatGptResponse]);

  const getCheckboxValues = () => {
  const userResp = currentQuestion?.userResponse;
  // Only use userResponse if it actually has data
  if (userResp && userResp.length > 0) {
    if (Array.isArray(userResp)) {
      return userResp;
    } else if (typeof userResp === "string") {
      return userResp.split(",").map((item) => item.trim());
    }
  }

  // Otherwise use AI-selected values
  if (value && value.length > 0) {
    return value;
  }

  return [];
};

console.log("Checkbox values:", getCheckboxValues(),value);

  const checkboxValues = getCheckboxValues();

  const UncheckedCircle = (
  <svg width="22" height="22" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="11" fill="#F0F0F0" />
  </svg>
);


  return (
    <Card
      className={`${styles.qstnCard} ${isRecording ? styles.disabledCard : ""}`}
    >
      <CardContent className={styles.cardContent}>
        <Typography
          variant="h3"
          component="div"
          className={styles.questionText}
        >
          {currentQuestion?.text || "Loading..."}
        </Typography>

        <FormControl component="fieldset" className={styles.formControl}>
          {/* {isRecording && (
            <Typography
              variant="body2"
              color="textSecondary"
              sx={{ mb: 2, fontStyle: "italic" }}
            >
              Please use voice commands while recording is active
            </Typography>
          )} */}
          <FormGroup>
            {currentQuestion &&
              currentQuestion?.choices?.map((option, index) => (
                <FormControlLabel
                  key={index}
                  classes={{
                    label: styles.customLabel, // create this in your CSS module
                  }}
                  className={styles.radioOption}
                  control={
                    <Checkbox
                     icon={UncheckedCircle}
                     checkedIcon={<CheckCircleIcon style={{ color: "#237e0d", fontSize: 22 }} />}
                      // className={styles.radioButton}
                      checked={checkboxValues?.includes(option.value)}
                      value={option.value}
                      onChange={handleMultipleChange}
                      disabled={isRecording}
                    />
                  }
                  label={option.value}
                />
              ))}
          </FormGroup>
        </FormControl>
      </CardContent>
    </Card>
  );
};

export default MultipleType;
