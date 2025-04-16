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

const MultipleType = () => {
  const { question, value, handleMultipleChange } = useDigitalAvatar();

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
          <FormGroup>
            {question?.choices?.map((option, index) => (
              <FormControlLabel
                key={index}
                classes={{
                  label: styles.customLabel, // create this in your CSS module
                }}
                className={styles.radioOption}
                control={
                  <Checkbox
                 
                    className={styles.radioButton}
                    checked={value.includes(option.value)}
                    value={option.value}
                    onChange={handleMultipleChange}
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
