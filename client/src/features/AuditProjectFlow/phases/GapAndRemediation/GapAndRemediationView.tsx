import { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Grid,
  IconButton,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import styles from "./components/GapAndRemediationView.module.css";
import StatusBar from "./components/StatusBar";

const GapAndRemediationView = () => {
  const [activeTab, setActiveTab] = useState("Requirement");

  const statusData = [
    { label: "In Progress", count: "47", color: "#1E88E5" },
    { label: "Resolved", count: "20", color: "#2E7D32" },
    { label: "Nearing SLA", count: "15", color: "#FF9800" },
    { label: "Exceeding SLA", count: "08", color: "#D32F2F" },
  ];

  const requirementsData = [
    {
      id: "01",
      title: "Requirement 01",
      description:
        "Install and maintain a firewall configuration to protect cardholder data.",
      progress: "04/08",
      dueDate: "29th Dec 2025",
    },
    {
      id: "02",
      title: "Requirement 02",
      description: "Do not use vendor-supplied defaults for system passwords.",
      progress: "01/08",
      dueDate: "29th Dec 2025",
    },
    {
      id: "03",
      title: "Requirement 03",
      description: "Protect stored cardholder data.",
      progress: "00/10",
      dueDate: "29th Dec 2025",
    },
    {
      id: "04",
      title: "Requirement 04",
      description:
        "Encrypt transmission of cardholder data across open public networks.",
      progress: "09/09",
      dueDate: "29th Dec 2025",
    },
  ];

  // Handle tab click
  const handleTabClick = (tabName) => {
    setActiveTab(tabName);
  };

  // Render content based on active tab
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
                          <Typography variant="h5" className={styles.reqProgress}>
                            {req.progress}
                          </Typography>
                          <Box className={styles.reqDate}>
                            <CalendarTodayIcon fontSize="small" />
                            <Typography variant="caption">Due date:</Typography>
                            <Typography variant="caption" fontWeight="bold">
                              {req.dueDate}
                            </Typography>
                          </Box>
                        </Box>
                        <IconButton className={styles.arrowButton}>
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
          <Box className={styles.emptyContent}>
            <Typography variant="h6" color="textSecondary" align="center">
              Device content will be displayed here
            </Typography>
          </Box>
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
      <Box className={styles.statusBar}>
        {statusData.map((status, index) => (
          <Box key={index} className={styles.statusItem}>
            <Typography variant="subtitle2" className={styles.statusLabel}>
              {status.label}
            </Typography>
            <Typography
              variant="h4"
              className={styles.statusCount}
              style={{ color: status.color }}
            >
              {status.count}
            </Typography>
          </Box>
        ))}
      </Box>

      <Box className={styles.filterBar}>
        <Box 
          className={`${styles.filterButton} ${activeTab === "Requirement" ? styles.activeFilter : ""}`}
          onClick={() => handleTabClick("Requirement")}
        >
          <Typography variant="body1">Requirement</Typography>
        </Box>
        <Box 
          className={`${styles.filterButton} ${activeTab === "Device" ? styles.activeFilter : ""}`}
          onClick={() => handleTabClick("Device")}
        >
          <Typography variant="body1">Device</Typography>
        </Box>
        <Box 
          className={`${styles.filterButton} ${activeTab === "Stakeholder" ? styles.activeFilter : ""}`}
          onClick={() => handleTabClick("Stakeholder")}
        >
          <Typography variant="body1">Stakeholder</Typography>
        </Box>
      </Box>

      <Box className={styles.contentContainer}>
        {renderContent()}
      </Box>
    </div>
  );
};

export default GapAndRemediationView;