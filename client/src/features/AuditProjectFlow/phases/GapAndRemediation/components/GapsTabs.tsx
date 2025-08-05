import { Typography, Box } from "@mui/material";
import DescriptionIcon from "@mui/icons-material/Description";
import { ClockFading } from "lucide-react";
import styles from "./styles/gapAndRemediationView.module.css";
import {useGapAndRemediationView} from "../useGapAndRemediationView";
const GapsTabs = () => {
  const { statusData } = useGapAndRemediationView();
  return (
    <Box className={styles.statusBar}>
      {statusData.map((status, index) => (
        <Box key={index} className={styles.statusItem}>
          {status.type === "total" && (
            <Box className={styles.iconContainer}>
              <DescriptionIcon className={styles.icon} />
            </Box>
          )}

          {status.type === "completed" && (
            <Box className={styles.iconContainer}>
              <ClockFading
                className={`${styles.icon} ${styles.completedIcon}`}
              />
            </Box>
          )}
          {status.type === "pending" && (
            <Box className={styles.iconContainer}>
              <ClockFading className={`${styles.icon} ${styles.pendingIcon}`} />
            </Box>
          )}

          <Box className={styles.textContainer}>
            <Typography
              variant="h4"
              className={styles.statusCount}
              style={{ color: status.color }}
            >
              {status.count}
            </Typography>
            <Typography variant="subtitle2" className={styles.statusLabel}>
              {status.label}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default GapsTabs;
