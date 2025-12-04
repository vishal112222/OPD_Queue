// GapCard.tsx
import { Card, CardContent, Typography, Box, IconButton } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import styles from "./styles/gapAndRemediationView.module.css";
import { GapCardProps, useGapAndRemediationView } from "../useGapAndRemediationView";
import MailOutlineIcon from "@mui/icons-material/MailOutline";

const GapCard = ({
  title,
  description,
  totalGaps,
  completedGaps,
  onClick,
}: GapCardProps) => {
 
  const {isEmail} = useGapAndRemediationView();

  return (
    <Card className={styles.reqCard}>
      <CardContent className={styles.reqCardContent}>
        <Box>
          <Typography variant="subtitle1" className={styles.reqTitle}>
            {title}
          </Typography>
          {description &&
            (isEmail(description) ? (
              <div className={styles.emailContainer}>
                <span className={styles.emailText}>{description}</span>
                <MailOutlineIcon className={styles.emailIcon} />
              </div>
            ) : (
              <Typography variant="body2" className={styles.reqDescription}>
                {description}
              </Typography>
            ))}

       
        </Box>
           <Box className={styles.gapStatsRow}>
            <Box className={styles.gapStat}>
              <Typography variant="caption">Total gaps</Typography>
              <Typography className={styles.gapCount}>
                {String(totalGaps).padStart(2, "0")}
              </Typography>
            </Box>
            <Box className={styles.gapStat}>
              <Typography variant="caption">Completed gaps</Typography>
              <Typography className={`${styles.gapCount} ${styles.completed}`}>
                {String(completedGaps).padStart(2, "0")}
              </Typography>
            </Box>
        <IconButton className={styles.arrowButton} onClick={onClick}>
          <ArrowForwardIcon />
        </IconButton>
          </Box>
      </CardContent>
    </Card>
  );
};

export default GapCard;
