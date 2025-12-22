import { Card, CardContent, FormControl, Typography } from "@mui/material";
import useDigitalAvatar from "../useDigitalAvatar";
import styles from "../DigitalAvatar.module.css";
const LongAndShortType = () => {
  const {
    currentQuestion,
    userSpeech,
    dispatch,
    setResponses,
    setUserSpeech,
    isRecording,
    handleChange,
  } = useDigitalAvatar();

  const textValue = (() => {
    if (userSpeech && userSpeech.trim().length > 0) return userSpeech;
    if (
      typeof currentQuestion?.userResponse === "string" &&
      currentQuestion.userResponse.trim().length > 0
    )
      return currentQuestion.userResponse;
    return "";
  })();

  const handleBlurWrapper = (value: string) => {
    handleChange({
      target: { value },
    } as React.ChangeEvent<HTMLInputElement>);
  };

  return (
    <Card
      className={`${styles.qstnCard} ${isRecording ? styles.disabledCard : ""}`}
    >
      <CardContent className={styles.cardContent}>
        <Typography className={styles.questionText}>
          {currentQuestion?.text || "Loading..."}
        </Typography>

        <FormControl className={styles.formControl}>
          {isRecording && (
            <Typography sx={{ mb: 2, fontStyle: "italic" }}>
              Please use voice commands while recording is active
            </Typography>
          )}

          <textarea
            className={styles.textarea}
            value={textValue}
            onChange={(e) => {
              const val = e.target.value;
              setUserSpeech(val);
              dispatch(setResponses([val]));
            }}
            onBlur={(e) => {
              handleBlurWrapper(e.target.value);
            }}
            disabled={isRecording}
          />
        </FormControl>
      </CardContent>
    </Card>
  );
};
export default LongAndShortType;
