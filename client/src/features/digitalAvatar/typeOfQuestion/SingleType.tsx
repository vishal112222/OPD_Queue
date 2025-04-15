import { Card, CardContent, FormControl, FormControlLabel, Radio, RadioGroup, Typography } from '@mui/material'
import useDigitalAvatar from '../useDigitalAvatar';
import styles from '../DigitalAvatar.module.css'
const SingleType = () => {
     const { question, value, handleChange ,chatGptResponse} = useDigitalAvatar();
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
          {question && question?.choices?.map((option,index) => (
            
          <FormControlLabel
            key={index}
            className={styles.radioOption}
            value={
              chatGptResponse?.replace(/\.$/, "").toLowerCase() === option.value.toLowerCase()
                ? option.value
                : undefined
            }
            control={<Radio className={styles.radioButton} />}
            label={option.value}
          />
          ))}

        </RadioGroup>
      </FormControl>
    </CardContent>
  </Card>
  )
}

export default SingleType