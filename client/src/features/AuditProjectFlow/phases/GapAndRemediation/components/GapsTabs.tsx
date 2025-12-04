import { Typography, Box } from "@mui/material";
import { CircleCheckBig, CircleX, FileText } from "lucide-react";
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
              <FileText  className={styles.icon} />
            </Box>
          )}

          {status.type === "completed" && (
            <Box className={styles.completedIconContainer}>
              <CircleCheckBig 
                className={`${styles.icon} ${styles.completedIcon}`}
              />
            </Box>
          )}
          {status.type === "pending" && (
            <Box className={styles.pendingIconContainer}>
              <CircleX  className={`${styles.icon} ${styles.pendingIcon}`} />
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
