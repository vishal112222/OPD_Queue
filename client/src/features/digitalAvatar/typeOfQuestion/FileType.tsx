import {
  Card,
  CardContent,
  FormControl,
  Typography,
} from "@mui/material";
import useDigitalAvatar from "../useDigitalAvatar";
import styles from "../DigitalAvatar.module.css";
const FileType = () => {
  const { question } = useDigitalAvatar();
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
         <input type="file" />
        </FormControl>
      </CardContent>
    </Card>
  );
};

export default FileType;
