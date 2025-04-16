import {
  Card,
  CardContent,
  FormControl,
  Typography,
} from "@mui/material";
import useDigitalAvatar from "../useDigitalAvatar";
import styles from "../DigitalAvatar.module.css";
const LongAndShortType = () => {
  const { question, value } = useDigitalAvatar();
  console.log("wjvdehskclaeb,dsfnmcsla.kdf",question);
  return (
    <Card className={styles.qstnCard}>
      <CardContent className={styles.cardContent}>
        <Typography
          variant="h3"
          component="div"
          className={styles.questionText}
        >
          {question?.text || "Loading..."}
        </Typography>

        <FormControl component="fieldset" className={styles.formControl}>
          <textarea className={styles.textarea} value={value}></textarea>
        </FormControl>
      </CardContent>
    </Card>
  );
};

export default LongAndShortType;
