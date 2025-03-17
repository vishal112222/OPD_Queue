import { Box } from "@mui/material";
import useGapAndRemediationView from "../useGapAndRemediationView";
import styles from "./gapAndRemediationView.module.css";

const StatusBar = () => {
  const { hoverData, handleMouseLeave, handleMouseEnter } =
    useGapAndRemediationView();
  return (
    <Box className={styles.chartContainer}>
      <svg width="300" height="300" viewBox="0 0 300 300">
        <circle
          cx="150"
          cy="150"
          r="120"
          fill="#f4f5f7"
          stroke="#f0f0f0"
          strokeWidth="25"
        />
        <circle
          cx="150"
          cy="150"
          r="85"
          fill="#f4f5f7"
          stroke="#f0f0f0"
          strokeWidth="20"
        />
        <circle
          cx="150"
          cy="150"
          r="55"
          fill="#f4f5f7"
          stroke="#f0f0f0"
          strokeWidth="15"
        />
        <circle
          cx="150"
          cy="150"
          r="30"
          fill="#f4f5f7"
          stroke="#f0f0f0"
          strokeWidth="10"
        />

        {/* Progress Circles */}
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
          onMouseEnter={(e) => handleMouseEnter(80, "#1E88E5", e)}
          onMouseLeave={handleMouseLeave}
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
          onMouseEnter={(e) => handleMouseEnter(50, "#2E7D32", e)}
          onMouseLeave={handleMouseLeave}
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
          onMouseEnter={(e) => handleMouseEnter(30, "#FF9800", e)}
          onMouseLeave={handleMouseLeave}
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
          onMouseEnter={(e) => handleMouseEnter(30, "#D32F2F", e)}
          onMouseLeave={handleMouseLeave}
        />
      </svg>

      {hoverData && (
        <div
          className={styles.hoverLabel}
          style={{
            position: "absolute",
            left: hoverData.x + 10,
            top: hoverData.y - 20,
            backgroundColor: hoverData.color,
            color: "white",
            padding: "5px 10px",
            borderRadius: "5px",
            fontSize: "14px",
            pointerEvents: "none",
          }}
        >
          {hoverData.percentage}%
        </div>
      )}
    </Box>
  );
};

export default StatusBar;
