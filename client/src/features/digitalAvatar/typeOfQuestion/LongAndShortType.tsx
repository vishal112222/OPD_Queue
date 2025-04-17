import { Card, CardContent, FormControl, Typography } from "@mui/material";
import useDigitalAvatar from "../useDigitalAvatar";
import styles from "../DigitalAvatar.module.css";
const LongAndShortType = () => {
  const { currentQuestion, userSpeech } = useDigitalAvatar();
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
          <textarea className={styles.textarea} value={userSpeech}></textarea>
        </FormControl>
      </CardContent>
    </Card>
  );
};

export default LongAndShortType;
