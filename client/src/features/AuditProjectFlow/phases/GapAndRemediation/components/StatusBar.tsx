import { Box } from '@mui/material'
import styles from './gapAndRemediationView.module.css'
const StatusBar = () => {
  return (
    <Box className={styles.chartContainer}>
    <svg width="300" height="300" viewBox="0 0 300 300">
      <defs>
        <filter id="shadow1" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="1"
            stdDeviation="2"
            floodColor="#00000033"
          />
        </filter>
        <filter id="shadow2" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="1"
            stdDeviation="1.5"
            floodColor="#00000033"
          />
        </filter>
        <filter id="shadow3" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="1"
            stdDeviation="1"
            floodColor="#00000033"
          />
        </filter>
        <filter id="shadow4" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="0.5"
            stdDeviation="0.5"
            floodColor="#00000033"
          />
        </filter>
      </defs>

      <circle
        cx="150"
        cy="150"
        r="120"
        fill="#f4f5f7"
        stroke="#f0f0f0"
        strokeWidth="25"
        filter="url(#shadow1)"
      />
      <circle
        cx="150"
        cy="150"
        r="85"
        fill="#f4f5f7"
        stroke="#f0f0f0"
        strokeWidth="20"
        filter="url(#shadow2)"
      />
      <circle
        cx="150"
        cy="150"
        r="55"
        fill="#f4f5f7"
        stroke="#f0f0f0"
        strokeWidth="15"
        filter="url(#shadow3)"
      />
      <circle
        cx="150"
        cy="150"
        r="30"
        fill="#f4f5f7"
        stroke="#f0f0f0"
        strokeWidth="10"
        filter="url(#shadow4)"
      />

      <circle
        cx="150"
        cy="150"
        r="120"
        fill="none"
        stroke="#1E88E5"
        strokeWidth="25"
        strokeDasharray="754"
        strokeDashoffset="150"
        className={styles.progressCircle}
      />
      <circle
        cx="150"
        cy="150"
        r="85"
        fill="none"
        stroke="#2E7D32"
        strokeWidth="20"
        strokeDasharray="534"
        strokeDashoffset="200"
        className={styles.progressCircle}
      />
      <circle
        cx="150"
        cy="150"
        r="55"
        fill="none"
        stroke="#FF9800"
        strokeWidth="15"
        strokeDasharray="346"
        strokeDashoffset="180"
        className={styles.progressCircle}
      />
      <circle
        cx="150"
        cy="150"
        r="30"
        fill="none"
        stroke="#D32F2F"
        strokeWidth="10"
        strokeDasharray="188"
        strokeDashoffset="140"
        className={styles.progressCircle}
      />
    </svg>
  </Box>
  )
}

export default StatusBar