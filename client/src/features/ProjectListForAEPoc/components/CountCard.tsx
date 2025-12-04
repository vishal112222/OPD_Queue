import { Typography, Box } from "@mui/material";
import { Building, Shield, Users } from "lucide-react";
import styles from "./CountCard.module.css";

interface GapsTabsProps {
  assessorsCount: number;
  departmentCount: number;
}
type StatusType = "assessors" | "category" | "department";

const GapsTabs = ({ assessorsCount, departmentCount }: GapsTabsProps) => {
  const statusData: {
    label: string;
    count: number;
    type: StatusType;
  }[] = [
    {
      label: "Total no. of assessors",
      count: assessorsCount,
      type: "assessors",
    },
    { label: "Total asset Category", count: 4, type: "category" },
    { label: "Total Departments", count: departmentCount, type: "department" },
  ];

  const renderIcon = (type: StatusType) => {
    switch (type) {
      case "assessors":
        return (
          <Box className={styles.iconContainerU}>
            <Users className={styles.icon} />
          </Box>
        );
      case "category":
        return (
          <Box className={styles.iconContainerS}>
            <Shield className={styles.icon} />
          </Box>
        );
      case "department":
        return (
          <Box className={styles.iconContainerB}>
            <Building className={styles.icon} />
          </Box>
        );
      default:
        return null;
    }
  };

  return (
    <div className={styles.cardContainer}>
      {statusData.map((status, index) => (
        <div key={index} className={styles.card}>
          <div className={styles.cardContent}>
            {renderIcon(status.type)}

            <div className={styles.textContainer}>
              <Typography variant="h4">{status.label}</Typography>

              <div className={styles.count}>{status.count}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GapsTabs;
