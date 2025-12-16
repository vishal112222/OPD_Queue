import  { useEffect } from "react";
import useGapAndRemediationView from "../useGapAndRemediationView";
import { Card, CardContent, Typography, Chip, Box } from "@mui/material";
import styles from "../styles/GapAndRemediationCards.module.css";
import Pagination from "../../../../common/ui/Pagination";

const GapAndRemediationCards = () => {
  const {
    assessors,
    fetchAEPocData,
    sort,
    currentPage,
    totalCount,
    pageSize,
    setCurrentPage,
    search,
  } = useGapAndRemediationView();

  useEffect(() => {
    fetchAEPocData();
  }, [sort, currentPage, search]);

  return (
    <div className={styles.cardGridContainer}>
      <div className={styles.cardGrid}>
        {assessors.map((item, index) => (
          <Card key={index} className={styles.card}>
            <CardContent className={styles.cardContent}>
              {/* HEADER */}
              <Box className={styles.header}>
                <Typography className={styles.name}>
                  {item.AEInternalAssessorName || item.AEInternalAssessor}
                </Typography>

                <Chip
                  label={item.status}
                  size="small"
                  className={`${styles.statusChip} ${
                    item.status === "Completed"
                      ? styles.completed
                      : styles.inProgress
                  }`}
                />
              </Box>

              {/* DIVIDER */}
              <div className={styles.divider} />

              {/* DETAILS */}
              <Box className={styles.detailsBox}>
                <Typography className={styles.detail}>
                  <span>Gap identified on :</span>{" "}
                  {new Date(item.lastGapIdentifiedOn).toLocaleDateString(
                    "en-GB",
                    {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    }
                  )}
                </Typography>

                <Typography className={styles.detail}>
                  <span>Total gaps identified :</span>{" "}
                  {String(item.totalGapsIdentified).padStart(2, "0")}
                </Typography>
              </Box>

              <div className={styles.divider} />
              <Box className={styles.footerBox} />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* PAGINATION */}
      {assessors && assessors.length > 0 &&
      <div className={styles.paginationContainer}>
      <Pagination
        currentPage={currentPage}
        totalPages={Math.ceil(totalCount / pageSize)}
        pageSize={pageSize}
        totalItems={totalCount}
        onPageChange={setCurrentPage}
        />
      </div>
      }
    </div>
  );
};

export default GapAndRemediationCards;
