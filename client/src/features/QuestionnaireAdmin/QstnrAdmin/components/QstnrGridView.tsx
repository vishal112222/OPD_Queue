import {
  Grid,
  Card,
  CardContent,
  Typography,
  IconButton,
  Switch,
  CardActions,
  Box,
} from "@mui/material";
import { MoreVert as MoreVertIcon } from "@mui/icons-material";
import styles from "../QstnrAdmin.module.css";
const QstnrGridView = () => {
  const rows = [
    {
      name: "eComm Questionnaire",
      icon: "🛒",
      compliance: "PCI DSS V4",
      datePublished: "10 Jan 2024",
      lastUpdated: "10 Jan 2024",
      status: "Draft",
      version: "v1",
    },
    {
      name: "Energy Questionnaire",
      icon: "⚡",
      compliance: "PCI DSS V4",
      datePublished: "06 Oct 2024",
      lastUpdated: "06 Oct 2024",
      status: "Active",
      version: "v1",
    },
    {
      name: "Financial Questionnaire",
      icon: "🏦",
      compliance: "PCI DSS V4",
      datePublished: "10 Jan 2024",
      lastUpdated: "10 Jan 2024",
      status: "Active",
      version: "v1",
    },
    {
      name: "Transport Questionnaire",
      icon: "🚗",
      compliance: "PCI DSS V4",
      datePublished: "10 Jan 2024",
      lastUpdated: "10 Jan 2024",
      status: "Active",
      version: "v1",
    },
    {
      name: "Medical Questionnaire",
      icon: "🏥",
      compliance: "HIPAA",
      datePublished: "15 Feb 2024",
      lastUpdated: "20 Feb 2024",
      status: "Active",
      version: "v1",
    },
    {
      name: "Education Questionnaire",
      icon: "🎓",
      compliance: "FERPA",
      datePublished: "05 Mar 2024",
      lastUpdated: "10 Mar 2024",
      status: "Draft",
      version: "v2",
    },
  ];

  return (
    <Grid container spacing={2} sx={{ mt: 2 }}>
      {rows.map((row, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <Card className={styles.qstnrCardView}>
            <CardContent>
              <Box className={styles.qstnrCardViewContent}>
                <Typography variant="h2">{row.icon}</Typography>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: "bold", mb: 1, fontSize: "1rem" }}
                >
                  {row.name}
                </Typography>
              </Box>
              <Typography
                variant="body2"
                className={styles.qstnrCardComplianceTitle}
              >
                {row.compliance}
              </Typography>
              <Typography variant="body2" sx={{ mt: 2 }}>
                Published: {row.datePublished}
              </Typography>
              <Typography variant="body2">
                Last modified: {row.lastUpdated}
              </Typography>
            </CardContent>
            <CardActions
              sx={{ display: "flex", justifyContent: "space-between" }}
            >
              <Switch checked={row.status === "Active"} />
              <IconButton>
                <MoreVertIcon />
              </IconButton>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default QstnrGridView;
