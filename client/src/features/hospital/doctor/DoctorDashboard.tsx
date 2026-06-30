import { useCallback, useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Chip,
  Fab,
  AppBar,
  Toolbar,
  IconButton,
  TextField,
  Stack,
  Alert,
  Avatar,
  Divider,
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import PhoneIcon from "@mui/icons-material/Phone";
import LogoutIcon from "@mui/icons-material/Logout";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import HealingIcon from "@mui/icons-material/Healing";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import { logoutUser } from "../../../redux/loginSlice";
import useAxios from "../../../api/useAxios";
import {
  getDoctorQueue,
  callNextPatient,
  startConsultation,
  completeConsultation,
  markNoShow,
  DoctorQueueData,
} from "../../../api/hospital";
import { useQueueSocket } from "../../../common/hooks/useQueueSocket";
import { LoadingState, ErrorState } from "../../../common/component/hospital/PageStates";

export default function DoctorDashboard() {
  const axios = useAxios();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.login.user);
  const doctorId = user?.doctorId;

  const [queue, setQueue] = useState<DoctorQueueData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [notes, setNotes] = useState("");
  const [completedCount, setCompletedCount] = useState(4); // Default mock starting value
  const [time, setTime] = useState(new Date());

  // Clock effect
  useEffect(() => {
    const clock = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(clock);
  }, []);

  const loadQueue = useCallback(async () => {
    if (!doctorId) return;
    try {
      const res = await getDoctorQueue(axios, doctorId);
      setQueue(res.data);
      setError("");
    } catch {
      setError("Failed to load queue");
    } finally {
      setLoading(false);
    }
  }, [axios, doctorId]);

  useEffect(() => {
    loadQueue();
  }, [loadQueue]);

  useQueueSocket(doctorId, () => {
    loadQueue();
  });

  const handleLogout = async () => {
    await dispatch(logoutUser(axios));
    navigate("/");
  };

  const runAction = async (action: () => Promise<unknown>, isCompleteAction = false) => {
    setActionLoading(true);
    try {
      await action();
      if (isCompleteAction) {
        setCompletedCount((prev) => prev + 1);
        setNotes(""); // Reset notes text
      }
      await loadQueue();
    } catch {
      setError("Action failed. Please try again.");
    } finally {
      setActionLoading(false);
    }
  };

  if (!doctorId) return <ErrorState message="Doctor profile not linked to this account." />;
  if (loading) return <LoadingState message="Loading your queue..." />;

  const current = queue?.currentPatient;
  const visitId = current?.visitId;

  // Format Triage Questions & Answers nicely
  let parsedAnswers: any[] = [];
  if (current?.triageAssessment?.answers) {
    try {
      parsedAnswers = typeof current.triageAssessment.answers === "string" 
        ? JSON.parse(current.triageAssessment.answers)
        : current.triageAssessment.answers;
    } catch (e) {
      console.error("Error parsing answers JSON", e);
    }
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F5F7FA", pb: 12 }}>
      {/* Top Professional Command Header */}
      <AppBar position="static" elevation={0} sx={{ bgcolor: "#0d47a1", borderBottom: "1px solid rgba(255,255,255,0.15)" }}>
        <Toolbar sx={{ py: 1.5, px: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, flex: 1 }}>
            <Avatar sx={{ bgcolor: "#fff", color: "#0d47a1", fontWeight: 800 }}>
              {user?.name?.charAt(0) || "D"}
            </Avatar>
            <Box>
              <Typography variant="h5" fontWeight={900} letterSpacing={0.5} sx={{ lineHeight: 1.2 }}>
                Dr. {user?.name}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.85, fontSize: "0.85rem", fontWeight: 500 }}>
                Room {queue?.roomNumber || "101"} · OPD Consultation Console
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, bgcolor: "rgba(255, 255, 255, 0.1)", px: 2, py: 0.75, borderRadius: 2 }}>
              <AccessTimeIcon sx={{ fontSize: "1.1rem" }} />
              <Typography variant="body2" fontWeight={700}>
                {time.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
              </Typography>
            </Box>

            <IconButton color="inherit" onClick={handleLogout} sx={{ bgcolor: "rgba(255,255,255,0.1)", "&:hover": { bgcolor: "rgba(255,255,255,0.2)" } }}>
              <LogoutIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 4, maxWidth: 1400, mx: "auto" }}>
        {error && <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>{error}</Alert>}

        <Grid container spacing={3}>
          {/* LEFT: Current Patient & Timeline Assessment */}
          <Grid item xs={12} lg={8}>
            {/* Current Patient Card */}
            <Paper elevation={3} sx={{ p: 4, borderRadius: 3, border: "1.5px solid #0d47a1", mb: 3 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                <Typography variant="h5" fontWeight={900} color="#0d47a1">
                  CURRENT ACTIVE PATIENT
                </Typography>
                <Chip 
                  label={current?.status?.replace("_", " ") || "IDLE"} 
                  color={current?.status === "IN_PROGRESS" ? "success" : current?.status === "CALLED" ? "primary" : "default"}
                  sx={{ fontWeight: 800, fontSize: "0.85rem", textTransform: "uppercase" }}
                />
              </Box>

              {current ? (
                <Box>
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={8}>
                      <Typography variant="h2" fontWeight={900} color="#d32f2f">
                        Token {current.tokenNo}
                      </Typography>
                      <Typography variant="h4" fontWeight={800} mt={1.5} color="#333">
                        {current.patient.name}
                      </Typography>
                      <Typography variant="body1" color="text.secondary" mt={0.5} sx={{ fontSize: "1.1rem" }}>
                        Age: <strong>{current.patient.age}</strong> · Gender: <strong>{current.patient.gender}</strong> · ID: <strong>{current.patient.patientNumber}</strong>
                      </Typography>

                      <Stack direction="row" spacing={2} mt={4} flexWrap="wrap">
                        {current.status === "CALLED" && (
                          <Button 
                            variant="contained" 
                            color="success" 
                            size="large"
                            startIcon={<PlayArrowIcon />}
                            disabled={actionLoading}
                            onClick={() => runAction(() => startConsultation(axios, doctorId, visitId!))}
                            sx={{ py: 1.5, px: 4, fontWeight: 800, borderRadius: 2.5, fontSize: "1rem" }}
                          >
                            Start Consultation
                          </Button>
                        )}
                        {current.status === "IN_PROGRESS" && (
                          <Button 
                            variant="contained" 
                            color="success" 
                            size="large"
                            startIcon={<CheckCircleIcon />}
                            disabled={actionLoading}
                            onClick={() => runAction(() => completeConsultation(axios, doctorId, visitId!, notes || undefined), true)}
                            sx={{ py: 1.5, px: 4, fontWeight: 800, borderRadius: 2.5, fontSize: "1rem" }}
                          >
                            Complete Consultation
                          </Button>
                        )}
                        {(current.status === "CALLED" || current.status === "WAITING") && (
                          <Button 
                            variant="contained" 
                            color="error" 
                            size="large"
                            startIcon={<CancelIcon />}
                            disabled={actionLoading}
                            onClick={() => runAction(() => markNoShow(axios, doctorId, visitId!))}
                            sx={{ py: 1.5, px: 3, fontWeight: 800, borderRadius: 2.5, fontSize: "1rem", bgcolor: "#d32f2f" }}
                          >
                            Mark No Show
                          </Button>
                        )}
                      </Stack>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      {current.status === "IN_PROGRESS" && (
                        <TextField 
                          label="Consultation Notes / Prescription" 
                          placeholder="Enter symptoms, findings, and medications..."
                          multiline 
                          rows={6} 
                          fullWidth 
                          value={notes} 
                          onChange={(e) => setNotes(e.target.value)} 
                          variant="outlined"
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 3
                            }
                          }}
                        />
                      )}
                    </Grid>
                  </Grid>

                  <Divider sx={{ my: 3 }} />

                  {/* AI Triage Assessment Timeline */}
                  <Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                      <HealingIcon color="primary" />
                      <Typography variant="h6" fontWeight={800} color="#0d47a1">
                        Patient Assessment Summary
                      </Typography>
                    </Box>

                    {current.triageAssessment ? (
                      <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: "#fcfdfe", border: "1px solid #e3f2fd" }}>
                        <Grid container spacing={2} mb={2.5}>
                          <Grid item xs={12} sm={6}>
                            <Typography variant="body2" color="text.secondary" fontWeight={500}>
                              AI Recommended Department:
                            </Typography>
                            <Typography variant="body1" fontWeight={800} color="#0d47a1">
                              {current.triageAssessment.recommendedDepartment?.name || "General OPD"}
                            </Typography>
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <Typography variant="body2" color="text.secondary" fontWeight={500}>
                              AI Confidence Score:
                            </Typography>
                            <Typography variant="body1" fontWeight={800} color="#2e7d32">
                              {current.triageAssessment.confidenceScore 
                                ? `${Math.round(current.triageAssessment.confidenceScore * 100)}%` 
                                : "—"}
                            </Typography>
                          </Grid>
                        </Grid>

                        <Typography variant="subtitle2" fontWeight={800} mb={1.5} color="text.secondary" letterSpacing={0.5}>
                          QUESTION & ANSWER TIMELINE
                        </Typography>

                        <Stack spacing={1.5} sx={{ maxHeight: 220, overflowY: "auto", pr: 1 }}>
                          {parsedAnswers.length > 0 ? (
                            parsedAnswers.map((ans: any, idx: number) => (
                              <Box key={idx} sx={{ p: 2, bgcolor: "#f5f5f5", borderRadius: 2, borderLeft: "4px solid #1565c0" }}>
                                <Typography variant="body2" color="text.secondary" fontWeight={800}>
                                  Q: {ans.question}
                                </Typography>
                                <Typography variant="body2" fontWeight={600} color="#333" sx={{ mt: 0.5 }}>
                                  A: {ans.answer}
                                </Typography>
                              </Box>
                            ))
                          ) : (
                            <Typography variant="body2" color="text.secondary" sx={{ fontStyle: "italic" }}>
                              No questions answered.
                            </Typography>
                          )}
                        </Stack>
                      </Paper>
                    ) : (
                      <Typography variant="body2" color="text.secondary" sx={{ fontStyle: "italic" }}>
                        No initial triage data generated for this visit.
                      </Typography>
                    )}
                  </Box>
                </Box>
              ) : (
                <Box sx={{ py: 6, textAlign: "center" }}>
                  <Typography variant="h6" color="text.secondary" sx={{ fontStyle: "italic" }}>
                    No patient is currently active. Click "Call Next Patient" below to serve the next waiting patient.
                  </Typography>
                </Box>
              )}
            </Paper>

            {/* Upcoming Patient Queue Table */}
            <Paper elevation={1} sx={{ p: 3, borderRadius: 3, border: "1px solid rgba(0,0,0,0.06)" }}>
              <Typography variant="h6" fontWeight={800} color="#333" mb={2}>
                Queue Table
              </Typography>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: "#f5f5f5" }}>
                    <TableCell><strong>Token No.</strong></TableCell>
                    <TableCell><strong>Patient Name</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {current && (
                    <TableRow sx={{ bgcolor: "#e3f2fd" }}>
                      <TableCell><strong>{current.tokenNo}</strong></TableCell>
                      <TableCell><strong>{current.patient.name}</strong></TableCell>
                      <TableCell>
                        <Chip label={current.status} size="small" color="primary" sx={{ fontWeight: 700 }} />
                      </TableCell>
                    </TableRow>
                  )}
                  {queue?.waitingQueue.map((e) => (
                    <TableRow key={e.tokenNo} hover>
                      <TableCell>{e.tokenNo}</TableCell>
                      <TableCell>{e.patientName}</TableCell>
                      <TableCell>
                        <Chip label="Waiting" size="small" color="warning" variant="outlined" sx={{ fontWeight: 700 }} />
                      </TableCell>
                    </TableRow>
                  ))}
                  {!queue?.waitingQueue.length && !current && (
                    <TableRow>
                      <TableCell colSpan={3} align="center" sx={{ py: 4, color: "text.secondary", fontStyle: "italic" }}>
                        No waiting patients in the queue.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </Paper>
          </Grid>

          {/* RIGHT: Queue Statistics Panel */}
          <Grid item xs={12} lg={4}>
            <Paper elevation={2} sx={{ p: 3, borderRadius: 3, height: "100%", border: "1px solid rgba(0,0,0,0.06)" }}>
              <Typography variant="h6" fontWeight={800} color="#333" mb={3}>
                QUEUE STATISTICS
              </Typography>

              <Stack spacing={3}>
                <Paper variant="outlined" sx={{ p: 2.5, display: "flex", alignItems: "center", gap: 2, bgcolor: "#fff8e1", border: "1px solid #ffe082" }}>
                  <HourglassEmptyIcon sx={{ fontSize: 40, color: "#ff8f00" }} />
                  <Box>
                    <Typography color="text.secondary" variant="caption" fontWeight={700}>WAITING PATIENTS</Typography>
                    <Typography variant="h4" fontWeight={900} color="#ff8f00">
                      {queue?.waitingCount ?? 0}
                    </Typography>
                  </Box>
                </Paper>

                <Paper variant="outlined" sx={{ p: 2.5, display: "flex", alignItems: "center", gap: 2, bgcolor: "#e8f5e9", border: "1px solid #a5d6a7" }}>
                  <CheckCircleOutlineIcon sx={{ fontSize: 40, color: "#2e7d32" }} />
                  <Box>
                    <Typography color="text.secondary" variant="caption" fontWeight={700}>COMPLETED TODAY</Typography>
                    <Typography variant="h4" fontWeight={900} color="#2e7d32">
                      {completedCount}
                    </Typography>
                  </Box>
                </Paper>

                <Paper variant="outlined" sx={{ p: 2.5, display: "flex", alignItems: "center", gap: 2, bgcolor: "#e3f2fd", border: "1px solid #90caf9" }}>
                  <AccessTimeIcon sx={{ fontSize: 40, color: "#1565c0" }} />
                  <Box>
                    <Typography color="text.secondary" variant="caption" fontWeight={700}>AVG. CONSULTATION TIME</Typography>
                    <Typography variant="h4" fontWeight={900} color="#1565c0">
                      4.5 mins
                    </Typography>
                  </Box>
                </Paper>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Box>

      {/* Floating Action Button (Always Visible) */}
      <Fab
        variant="extended"
        color="primary"
        disabled={actionLoading || (queue?.waitingCount ?? 0) === 0}
        onClick={() => runAction(() => callNextPatient(axios, doctorId))}
        sx={{
          position: "fixed",
          bottom: 32,
          right: 32,
          px: 5,
          py: 3.5,
          fontSize: "1.25rem",
          fontWeight: 900,
          borderRadius: 4,
          bgcolor: "#d32f2f",
          color: "#fff",
          "&:hover": { bgcolor: "#b71c1c" },
          boxShadow: "0 8px 24px rgba(0,0,0,0.3)"
        }}
      >
        <PhoneIcon sx={{ mr: 1.5 }} /> CALL NEXT PATIENT ({queue?.waitingCount ?? 0})
      </Fab>
    </Box>
  );
}
