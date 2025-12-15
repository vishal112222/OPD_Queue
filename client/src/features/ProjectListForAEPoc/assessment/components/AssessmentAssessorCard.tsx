import { Card, CardContent, Typography, Chip, Box } from "@mui/material";
import styles from "../styles/AssessmentAssosserCard.module.css";
import { useEffect, useState } from "react";
import { getAssignedTasks } from "../../../../api/project";
import useAxios from "../../../../api/useAxios";

interface AssessmentAssessorCardData {
  assessorName: string;
  totalAssignments: number;
  lastAssignedDate: string;
  status: "Not Started" | "In Progress" | "Completed";
}

const AssessmentAssessorCard = () => {
  const axiosInstance = useAxios();
  const [assessors, setAssessors] = useState<AssessmentAssessorCardData[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      const response = await getAssignedTasks(
        axiosInstance,
        "6936618145e6ee70565987fb"
      ); // Replace with your API endpoint

      setAssessors(response);
    };
    fetchData();
  }, []);
  //     const data = [
  //     {
  //         "assessorName": "kuljeetassessor@com.com",
  //         "totalAssignments": 2,
  //         "lastAssignedDate": "2025-12-01T05:13:55.678Z",
  //         "status": "Completed"
  //     },
  //     {
  //         "assessorName": "kuljeet@com.com",
  //         "totalAssignments": 1,
  //         "lastAssignedDate": "2025-12-12T09:58:23.769Z",
  //         "status": "Completed"
  //     }
  // ]
  return (
    <div className={styles.cardGrid}>
      {assessors.map((item, index) => (
        <Card key={index} className={styles.card}>
          <CardContent className={styles.cardContent}>
            {/* Header */}
            <Box className={styles.header}>
              <Typography className={styles.name}>
                {item.assessorName}
              </Typography>

              <Chip
                label={item.status}
                size="small"
                className={`${styles.statusChip} ${
                  item.status === "Completed"
                    ? styles.completed
                    : item.status === "In Progress"
                    ? styles.inProgress
                    : styles.notStarted
                }`}
              />
            </Box>

            {/* Divider */}
            <div className={styles.divider} />
            <Box className={styles.detailsBox}>
              {/* Details */}
              <Typography className={styles.detail}>
                <span>Last asset assigned on :</span>{" "}
                {new Date(item.lastAssignedDate).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </Typography>

              <Typography className={styles.detail}>
                <span>Total assets assigned :</span>{" "}
                {String(item.totalAssignments).padStart(2, "0")}
              </Typography>
            </Box>
              <div className={styles.divider} />
              <Box className={styles.footerBox}>
              
              </Box>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default AssessmentAssessorCard;
