import {
  Card,
  CardContent,
  Checkbox,
  FormControl,
  FormControlLabel,
  RadioGroup,
  Typography,
} from "@mui/material";
import useDigitalAvatar from "../useDigitalAvatar";
import styles from "../DigitalAvatar.module.css";
const MultipleType = () => {
  const { question, value, handleChange } = useDigitalAvatar();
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
          <RadioGroup
            aria-label="antivirus-subscription"
            name="antivirus-subscription"
            value={value}
            onChange={handleChange}
          >
            {question &&
              question?.choices?.map((option, index) => (
                <FormControlLabel
                  key={index}
                  className={styles.radioOption}
                  value={option.value}
                  control={
                    <Checkbox
                      className={styles.radioButton}
                      checked={value.includes(option.value)}
                    />
                  }
                  label={option.value}
                />
              ))}
          </RadioGroup>
        </FormControl>
      </CardContent>
    </Card>
  );
};

export default MultipleType;
