import { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Chip,
  Avatar,
  TextField,
  InputAdornment,
} from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import PeopleIcon from "@mui/icons-material/People";
import QueueIcon from "@mui/icons-material/Queue";
import TodayIcon from "@mui/icons-material/Today";
import SearchIcon from "@mui/icons-material/Search";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import useAxios from "../../../api/useAxios";
import { getDepartments, getDoctors, getDoctorStatistics, DoctorStatistics } from "../../../api/hospital";
import StatCard from "../../../common/component/hospital/StatCard";
import { LoadingState, ErrorState } from "../../../common/component/hospital/PageStates";

export default function AdminDashboard() {
  const axios = useAxios();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [stats, setStats] = useState({
    departments: 0,
    doctors: 0,
    activeQueues: 0,
    patientsInQueue: 0,
  });
  const [queueStats, setQueueStats] = useState<DoctorStatistics[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [deptRes, docRes, statRes] = await Promise.all([
          getDepartments(axios),
          getDoctors(axios),
          getDoctorStatistics(axios),
        ]);
        const statistics = statRes.data;
        setQueueStats(statistics);
        setStats({
          departments: deptRes.data.filter((d) => d.isActive).length,
          doctors: docRes.data.filter((d) => d.user.isActive).length,
          activeQueues: statistics.filter((s) => s.activeQueueCount > 0).length,
          patientsInQueue: statistics.reduce((sum, s) => sum + s.activeQueueCount, 0),
        });
      } catch {
        setError("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [axios]);

  if (loading) return <LoadingState message="Loading dashboard..." />;
  if (error) return <ErrorState message={error} />;

  const filteredQueueStats = queueStats.filter((row) => {
    const nameMatch = row.doctorName.toLowerCase().includes(searchQuery.toLowerCase());
    const deptMatch = row.department.toLowerCase().includes(searchQuery.toLowerCase());
    return nameMatch || deptMatch;
  });

  // Get initials for doctor avatar
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <Box>
      {/* Header section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" fontWeight={800} color="#0F172A" sx={{ mb: 1, fontSize: "1.875rem" }}>
          Control Dashboard
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.875rem", color: "#64748B" }}>
          Real-time metrics, outpatient departments load, and doctor queues monitor.
        </Typography>
      </Box>

      {/* Metrics Section */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Total Departments" value={stats.departments} icon={<LocalHospitalIcon />} color="#0284C7" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Total Doctors" value={stats.doctors} icon={<PeopleIcon />} color="#10B981" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Active Queues" value={stats.activeQueues} icon={<QueueIcon />} color="#F59E0B" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Patients in Queue" value={stats.patientsInQueue} icon={<TodayIcon />} color="#EF4444" />
        </Grid>
      </Grid>

      {/* Live Table Section */}
      <Paper
        elevation={0}
        sx={{
          border: "1px solid #E2E8F0",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 1px 3px rgba(16, 24, 40, 0.05)",
          bgcolor: "#FFFFFF"
        }}
      >
        {/* Table header with Search Input */}
        <Box sx={{
          p: 3,
          borderBottom: "1px solid #E2E8F0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2
        }}>
          <Box>
            <Typography variant="body1" fontWeight={700} color="#0F172A" sx={{ mb: 0.5 }}>
              Live Queue Status
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.75rem", color: "#64748B" }}>
              Active consultations and token updates across departments.
            </Typography>
          </Box>
          <TextField
            placeholder="Search doctor or department..."
            size="small"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{
              width: { xs: "100%", sm: 260 },
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                bgcolor: "#F8FAFC",
              }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#94A3B8", fontSize: 20 }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Data Table */}
        <Box sx={{ overflowX: "auto" }}>
          <Table sx={{ minWidth: 650 }}>
            <TableHead>
              <TableRow sx={{ bgcolor: "#F8FAFC" }}>
                <TableCell sx={{ color: "#475569", fontWeight: 600, fontSize: "0.75rem", py: 2, borderBottom: "1px solid #E2E8F0" }}>
                  DOCTOR
                </TableCell>
                <TableCell sx={{ color: "#475569", fontWeight: 600, fontSize: "0.75rem", py: 2, borderBottom: "1px solid #E2E8F0" }}>
                  DEPARTMENT
                </TableCell>
                <TableCell sx={{ color: "#475569", fontWeight: 600, fontSize: "0.75rem", py: 2, borderBottom: "1px solid #E2E8F0" }}>
                  ROOM
                </TableCell>
                <TableCell sx={{ color: "#475569", fontWeight: 600, fontSize: "0.75rem", py: 2, borderBottom: "1px solid #E2E8F0" }}>
                  CURRENT TOKEN
                </TableCell>
                <TableCell sx={{ color: "#475569", fontWeight: 600, fontSize: "0.75rem", py: 2, borderBottom: "1px solid #E2E8F0" }}>
                  QUEUE COUNT
                </TableCell>
                <TableCell sx={{ color: "#475569", fontWeight: 600, fontSize: "0.75rem", py: 2, borderBottom: "1px solid #E2E8F0" }}>
                  STATUS
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredQueueStats.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 6, color: "#64748B", fontSize: "0.875rem" }}>
                    No active queues found
                  </TableCell>
                </TableRow>
              ) : (
                filteredQueueStats.map((row) => {
                  const isDoctorActive = row.activeQueueCount > 0;
                  return (
                    <TableRow key={row.doctorId} hover sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                      {/* Doctor avatar + Name */}
                      <TableCell sx={{ py: 2, borderBottom: "1px solid #F1F5F9" }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                          <Avatar sx={{
                            width: 32,
                            height: 32,
                            fontSize: "0.85rem",
                            fontWeight: 700,
                            bgcolor: isDoctorActive ? "#10B98115" : "#64748B15",
                            color: isDoctorActive ? "#10B981" : "#64748B",
                            border: `1px solid ${isDoctorActive ? "#10B9812A" : "#64748B2A"}`
                          }}>
                            {getInitials(row.doctorName)}
                          </Avatar>
                          <Typography variant="body2" fontWeight={600} color="#1E293B">
                            {row.doctorName}
                          </Typography>
                        </Box>
                      </TableCell>

                      {/* Department Chip */}
                      <TableCell sx={{ py: 2, borderBottom: "1px solid #F1F5F9" }}>
                        <Chip
                          label={row.department}
                          size="small"
                          sx={{
                            bgcolor: "#0284C70A",
                            color: "#0284C7",
                            fontWeight: 600,
                            fontSize: "0.75rem",
                            border: "1px solid #0284C71A"
                          }}
                        />
                      </TableCell>

                      {/* Room number */}
                      <TableCell sx={{ py: 2, borderBottom: "1px solid #F1F5F9", color: "#475569", fontWeight: 500 }}>
                        {row.roomNumber}
                      </TableCell>

                      {/* Current Token */}
                      <TableCell sx={{ py: 2, borderBottom: "1px solid #F1F5F9" }}>
                        {row.currentToken ? (
                          <Chip
                            label={row.currentToken}
                            size="small"
                            sx={{
                              bgcolor: "#F59E0B10",
                              color: "#D97706",
                              fontWeight: 700,
                              fontFamily: "monospace",
                              fontSize: "0.8rem",
                              border: "1px solid #F59E0B25"
                            }}
                          />
                        ) : (
                          <Typography variant="body2" color="text.secondary">—</Typography>
                        )}
                      </TableCell>

                      {/* Queue Count */}
                      <TableCell sx={{ py: 2, borderBottom: "1px solid #F1F5F9" }}>
                        <Typography variant="body2" fontWeight={700} color={isDoctorActive ? "#EF4444" : "#64748B"}>
                          {row.activeQueueCount}
                        </Typography>
                      </TableCell>

                      {/* Status Pulse */}
                      <TableCell sx={{ py: 2, borderBottom: "1px solid #F1F5F9" }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          <FiberManualRecordIcon
                            sx={{
                              fontSize: 10,
                              color: isDoctorActive ? "#10B981" : "#94A3B8",
                              animation: isDoctorActive ? "pulse 2s infinite" : "none",
                              "@keyframes pulse": {
                                "0%": { opacity: 0.4 },
                                "50%": { opacity: 1 },
                                "100%": { opacity: 0.4 }
                              }
                            }}
                          />
                          <Typography variant="caption" fontWeight={600} color={isDoctorActive ? "#10B981" : "#64748B"}>
                            {isDoctorActive ? "Serving" : "Idle"}
                          </Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </Box>
      </Paper>
    </Box>
  );
}
