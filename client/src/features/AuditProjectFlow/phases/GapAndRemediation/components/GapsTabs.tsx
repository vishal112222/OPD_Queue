import {

  Typography,
  Box,
} from "@mui/material";
import DescriptionIcon from "@mui/icons-material/Description";
import { ClockFading } from 'lucide-react';
import styles from "./styles/gapAndRemediationView.module.css"
const GapsTabs = ({totalNoOfGaps, PendingClient, PendingQsa}:{totalNoOfGaps:number, PendingClient:number, PendingQsa:number}) => {
     const statusData = [
    { label: "Total gaps", count: totalNoOfGaps, color: "#1E88E5", type: "total" },
    { label: "Pending client", count: PendingClient, color: "#EC8526", type: "completed" },
    { label: "Pending QSA", count: PendingQsa, color: "#DD524C", type: "pending" },
    // { label: "Exceeding SLA", count: "08", color: "#D32F2F" },
  ];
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
                  className={styles.icon}
                  style={{ color: "#EC8526" }}
                />
              </Box>
            )}
            {status.type === "pending" && (
              <Box className={styles.iconContainer}>
                <ClockFading
                  className={styles.icon}
                  style={{ color: "#f87171" }}
                />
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
  )
}

export default GapsTabs