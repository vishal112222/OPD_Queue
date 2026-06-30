import { Box, Typography } from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import styles from "./LoginSignupLeftPage.module.css";

const LoginSignupLeftPage = () => {
  return (
    <div className={styles.leftContainer}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
        <LocalHospitalIcon sx={{ fontSize: 48, color: "#fff" }} />
        <Typography variant="h5" fontWeight={800} color="#fff" sx={{ letterSpacing: 0.5 }}>
          Govt. District Hospital
        </Typography>
      </Box>

      <h1 className={styles.heading}>
        OPD Queue
        <br />
        Management System
      </h1>
      <p className={styles.subheading}>
        Fast, simple queue management for government hospitals.
        <br />
        Optimized for high-volume patient registration, real-time doctor queue updates, and public displays.
      </p>

      <Box sx={{
        mt: 5,
        p: 3,
        bgcolor: "rgba(255, 255, 255, 0.1)",
        backdropFilter: "blur(8px)",
        borderRadius: 3,
        border: "1px solid rgba(255, 255, 255, 0.2)",
        width: "100%",
        maxWidth: 420
      }}>
        <Typography variant="subtitle2" fontWeight={700} color="#fff" mb={1.5} sx={{ opacity: 0.9, letterSpacing: 1 }}>
          SYSTEM CAPABILITIES
        </Typography>
        <Typography variant="body2" color="rgba(255,255,255,0.85)" mb={1}>
          ✓ Touchscreen Kiosk with AI Triage Assistant
        </Typography>
        <Typography variant="body2" color="rgba(255,255,255,0.85)" mb={1}>
          ✓ Real-time WebSocket Queue Sync
        </Typography>
        <Typography variant="body2" color="rgba(255,255,255,0.85)">
          ✓ Direct Doctor Control Dashboard
        </Typography>
      </Box>
    </div>
  );
};

export default LoginSignupLeftPage;
