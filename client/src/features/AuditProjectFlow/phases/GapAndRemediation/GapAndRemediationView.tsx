import {
  Card,
  CardContent,
  Typography,
  Box,
  Grid,
  IconButton,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import styles from "./components/styles/gapAndRemediationView.module.css";
import StatusBar from "./components/StatusBar";
import useGapAndRemediationView from "./useGapAndRemediationView";
import { useNavigate } from "react-router-dom";
import GapsTabs from "./components/GapsTabs";

const GapAndRemediationView = () => {
  const navigate = useNavigate();
  const { activeTab, handleTabClick } = useGapAndRemediationView();

  const requirementsData = [
    {
      id: "01",
      title: "Requirement 01",
      description:
        "Install and maintain a firewall configuration to protect cardholder data.",
      totalGaps: 2,
      completedGaps: 2,
    },
    {
      id: "02",
      title: "Requirement 02",
      description: "Do not use vendor-supplied defaults for system passwords.",
      totalGaps: 8,
      completedGaps: 1,
    },
    {
      id: "03",
      title: "Requirement 03",
      description: "Protect stored cardholder data.",
      totalGaps: 10,
      completedGaps: 0,
    },
    {
      id: "04",
      title: "Requirement 04",
      description:
        "Encrypt transmission of cardholder data across open public networks.",
      totalGaps: 9,
      completedGaps: 9,
    },
    {
      id: "05",
      title: "Requirement 05",
      description:
        "Restrict access to cardholder data by business need to know.",
      totalGaps: 7,
      completedGaps: 5,
    },
    {
      id: "06",
      title: "Requirement 06",
      description: "Identify and authenticate access to system components.",
      totalGaps: 6,
      completedGaps: 3,
    },
    {
      id: "07",
      title: "Requirement 07",
      description: "Restrict physical access to cardholder data.",
      totalGaps: 4,
      completedGaps: 4,
    },
    {
      id: "08",
      title: "Requirement 08",
      description:
        "Track and monitor all access to network resources and cardholder data.",
      totalGaps: 10,
      completedGaps: 7,
    },
  ];
  const deviceData = [
    {
      id: "01",
      title: "Device 01",
      totalGaps: 2,
      completedGaps: 2,
    },
    {
      id: "02",
      title: "Device 02",
      totalGaps: 8,
      completedGaps: 1,
    },
    {
      id: "03",
      title: "Device 03",
      totalGaps: 10,
      completedGaps: 0,
    },
    {
      id: "04",
      title: "Device 04",
     totalGaps: 9,
      completedGaps: 9,
    },
    {
      id: "05",
      title: "Device 05",
      totalGaps: 7,
      completedGaps: 5,
    },
    {
      id: "06",
      title: "Device 06",
      totalGaps: 6,
      completedGaps: 3,
    },
    {
      id: "07",
      title: "Device 07",
      totalGaps: 4,
      completedGaps: 4,
    },
    {
      id: "08",
      title: "Device 08",
      totalGaps: 10,
      completedGaps: 7,
    },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "Requirement":
        return (
          <>
            <StatusBar />
            <Box className={styles.requirementsContainer}>
              <Grid container spacing={2}>
                {requirementsData.map((req, index) => (
                  <Grid item xs={12} md={6} key={index}>
                    <Card className={styles.reqCard}>
                      <CardContent className={styles.reqCardContent}>
                        <Box>
                          <Typography
                            variant="subtitle1"
                            className={styles.reqTitle}
                          >
                            {req.title}
                          </Typography>
                          <Typography
                            variant="body2"
                            className={styles.reqDescription}
                          >
                            {req.description}
                          </Typography>
                          <Box className={styles.gapStatsRow}>
                            <Box className={styles.gapStat}>
                              <Typography variant="caption">
                                Total gaps
                              </Typography>
                              <Typography className={styles.gapCount}>
                                {req.totalGaps.toString().padStart(2, "0")}
                              </Typography>
                            </Box>
                            <Box className={styles.gapStat}>
                              <Typography variant="caption">
                                Completed gaps
                              </Typography>
                              <Typography
                                className={`${styles.gapCount} ${styles.completed}`}
                              >
                                {req.completedGaps.toString().padStart(2, "0")}
                              </Typography>
                            </Box>
                          </Box>
                        </Box>
                        <IconButton
                          className={styles.arrowButton}
                          onClick={() => navigate("/landing/gap-remediation")}
                        >
                          <ArrowForwardIcon />
                        </IconButton>

                      
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </>
        );
      case "Device":
        return (
          <>
            <StatusBar />
            <Box className={styles.requirementsContainer}>
              <Grid container spacing={2}>
                {deviceData.map((req, index) => (
                  <Grid item xs={12} md={6} key={index}>
                    <Card className={styles.reqCard}>
                      <CardContent className={styles.reqCardContent}>
                        <Box>
                          <Typography
                            variant="subtitle1"
                            className={styles.reqTitle}
                          >
                            {req.title}
                          </Typography>
                        
                          <Box className={styles.gapStatsRow}>
                            <Box className={styles.gapStat}>
                              <Typography variant="caption">
                                Total gaps
                              </Typography>
                              <Typography className={styles.gapCount}>
                                {req.totalGaps.toString().padStart(2, "0")}
                              </Typography>
                            </Box>
                            <Box className={styles.gapStat}>
                              <Typography variant="caption">
                                Completed gaps
                              </Typography>
                              <Typography
                                className={`${styles.gapCount} ${styles.completed}`}
                              >
                                {req.completedGaps.toString().padStart(2, "0")}
                              </Typography>
                            </Box>
                          </Box>
                        </Box>
                        <IconButton
                          className={styles.arrowButton}
                          onClick={() => navigate("/landing/gap-remediation")}
                        >
                          <ArrowForwardIcon />
                        </IconButton>

                      
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </>
        );
      case "Stakeholder":
        return (
          <Box className={styles.emptyContent}>
            <Typography variant="h6" color="textSecondary" align="center">
              Stakeholder content will be displayed here
            </Typography>
          </Box>
        );
      default:
        return null;
    }
  };

  return (
    <div className={styles.container}>
      <Box>
        <GapsTabs />

        <Box className={styles.filterBar}>
          <Box
            className={`${styles.filterButton} ${
              activeTab === "Requirement" ? styles.activeFilter : ""
            }`}
            onClick={() => handleTabClick("Requirement")}
          >
            <Typography variant="body1">Requirement</Typography>
          </Box>
          <Box
            className={`${styles.filterButton} ${
              activeTab === "Device" ? styles.activeFilter : ""
            }`}
            onClick={() => handleTabClick("Device")}
          >
            <Typography variant="body1">Device</Typography>
          </Box>
          <Box
            className={`${styles.filterButton} ${
              activeTab === "Stakeholder" ? styles.activeFilter : ""
            }`}
            onClick={() => handleTabClick("Stakeholder")}
          >
            <Typography variant="body1">Stakeholder</Typography>
          </Box>
        </Box>

        <Box className={styles.contentContainer}>{renderContent()}</Box>
      </Box>

      <Box></Box>
    </div>
  );
};

export default GapAndRemediationView;
