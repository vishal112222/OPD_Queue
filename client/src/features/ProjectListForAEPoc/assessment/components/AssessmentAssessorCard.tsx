import { Card, CardContent, Typography, Chip, Box } from "@mui/material";
import styles from "../styles/AssessmentAssessorCard.module.css";
import { useEffect } from "react";
import useAEPocAssessmentView from "../useAEPocAssessmentView";
import Pagination from "../../../../common/ui/Pagination";

const AssessmentAssessorCard = () => {
  const {
    assessors,
    fetchAEPocData,
    sort,
    currentPage,
    totalCount,
    pageSize,
    setCurrentPage,
    search
  } = useAEPocAssessmentView();
  useEffect(() => {
    fetchAEPocData();
  }, [sort, currentPage,search]);

  return (
    <div className={styles.cardGridContainer}>
      <div className={styles.cardGrid}>
        {assessors?.map((item, index) => (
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
              <Box className={styles.footerBox}></Box>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className={styles.paginationContainer}>

      {assessors.length === 0 && (
        <Typography className={styles.noDataText}>
          No assessors found.
        </Typography>
      )}
      {assessors.length > 0 && (
        <Pagination
        currentPage={currentPage}
        totalPages={Math.ceil(totalCount / pageSize)}
        pageSize={pageSize}
        totalItems={totalCount}
        onPageChange={setCurrentPage}
        />
      )}
      </div>
      
    </div>
  );
};

export default AssessmentAssessorCard;
