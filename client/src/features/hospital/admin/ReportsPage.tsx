import { useEffect, useState } from "react";
import { Box, Typography, Paper, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import useAxios from "../../../api/useAxios";
import { getDoctorStatistics, DoctorStatistics } from "../../../api/hospital";
import { LoadingState, ErrorState } from "../../../common/component/hospital/PageStates";

export default function ReportsPage() {
  const axios = useAxios();
  const [stats, setStats] = useState<DoctorStatistics[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getDoctorStatistics(axios)
      .then((res) => setStats(res.data))
      .catch(() => setError("Failed to load reports"))
      .finally(() => setLoading(false));
  }, [axios]);

  if (loading) return <LoadingState message="Loading reports..." />;
  if (error) return <ErrorState message={error} />;

  const totalWaiting = stats.reduce((s, r) => s + r.activeQueueCount, 0);

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} color="#1A237E" mb={1}>
        Queue Reports
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={3}>
        Live queue statistics for today · Total patients waiting: {totalWaiting}
      </Typography>

      <Paper elevation={0} sx={{ border: "1px solid #E3E8EF", borderRadius: 2 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "#F5F7FA" }}>
              <TableCell><strong>Doctor</strong></TableCell>
              <TableCell><strong>Department</strong></TableCell>
              <TableCell><strong>Room</strong></TableCell>
              <TableCell><strong>Current Token</strong></TableCell>
              <TableCell><strong>Waiting Count</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {stats.map((row) => (
              <TableRow key={row.doctorId} hover>
                <TableCell>{row.doctorName}</TableCell>
                <TableCell>{row.department}</TableCell>
                <TableCell>{row.roomNumber}</TableCell>
                <TableCell>{row.currentToken || "—"}</TableCell>
                <TableCell>{row.activeQueueCount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}
