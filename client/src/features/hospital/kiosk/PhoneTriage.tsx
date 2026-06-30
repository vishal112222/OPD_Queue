import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  Stack,
  Paper,
  MenuItem,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
} from "@mui/material";
import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import RefreshIcon from "@mui/icons-material/Refresh";

import useAxios from "../../../api/useAxios";
import { registerPatient, getTwilioStatus } from "../../../api/hospital";
import { useTranslation } from "../../../common/hooks/translationContext";

export default function PhoneTriage() {
  const axios = useAxios();
  const { language } = useTranslation();
  const [step, setStep] = useState(0); // 0: Form, 1: Call In Progress, 2: Completed
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [patientForm, setPatientForm] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    preferredLanguage: "ENGLISH",
  });

  const [patientId, setPatientId] = useState("");
  const [triageAnswers, setTriageAnswers] = useState<any[]>([]);

  const QUESTIONS = [
    "Are you experiencing any fever or chills?",
    "Do you have a cough or difficulty breathing?",
    "How many days have you had these symptoms?",
    "Do you have any other symptoms like body pain or headache?"
  ];

  const handleRegisterAndCall = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await registerPatient(axios, {
        name: patientForm.name,
        age: Number(patientForm.age),
        gender: patientForm.gender === "Male" ? "Male" : patientForm.gender === "Female" ? "Female" : "Other",
        phone: patientForm.phone,
        preferredLanguage: language.toUpperCase(),
      });
      
      const newPatientId = res.data.patient.id;
      setPatientId(newPatientId);
      setStep(1);
      setTriageAnswers([]);
    } catch (err) {
      console.error(err);
      setError("Failed to register. Please check inputs and try again.");
    } finally {
      setLoading(false);
    }
  };

  // Poll call status from backend when in Step 1
  useEffect(() => {
    if (step !== 1 || !patientId) return;

    const intervalId = setInterval(async () => {
      try {
        const res = await getTwilioStatus(axios, patientId);
        if (res.data) {
          const { status, answers } = res.data;
          if (answers) {
            setTriageAnswers(answers);
          }
          if (status === "completed") {
            clearInterval(intervalId);
            setStep(2);
          }
        }
      } catch (err) {
        console.error("Error polling call status:", err);
      }
    }, 2000);

    return () => clearInterval(intervalId);
  }, [step, patientId, axios]);

  const reset = () => {
    setStep(0);
    setPatientForm({ name: "", age: "", gender: "", phone: "", preferredLanguage: "ENGLISH" });
    setPatientId("");
    setTriageAnswers([]);
    setError("");
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8f9fa", display: "flex", flexDirection: "column" }}>
      {/* Header Banner */}
      <Box sx={{ bgcolor: "#0d47a1", color: "#fff", py: 3, px: 3, textAlign: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
        <Typography variant="h3" fontWeight={900} letterSpacing={0.5}>
          AUTOMATED VOICE TRIAGE SERVICE
        </Typography>
        <Typography variant="subtitle1" fontWeight={500} sx={{ opacity: 0.85, mt: 1 }}>
          दूरध्वनीद्वारे ऑटोमेटेड तपासणी सेवा
        </Typography>
      </Box>

      {/* Main Container */}
      <Box sx={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", p: 4 }}>
        {error && (
          <Paper elevation={0} sx={{ position: "absolute", top: 120, p: 2, bgcolor: "#ffebee", border: "1px solid #f44336", borderRadius: 2, display: "flex", alignItems: "center", gap: 1, zIndex: 10 }}>
            <ErrorOutlineIcon color="error" />
            <Typography color="error.dark" fontWeight={700}>{error}</Typography>
          </Paper>
        )}

        {/* STEP 0: Form Entry */}
        {step === 0 && (
          <Paper elevation={4} sx={{ p: 5, maxWidth: 600, width: "100%", borderRadius: 4, bgcolor: "#fff", border: "1px solid rgba(0,0,0,0.06)" }}>
            <Box sx={{ textAlign: "center", mb: 4 }}>
              <PhoneInTalkIcon sx={{ fontSize: 70, color: "#0d47a1", mb: 2 }} />
              <Typography variant="h4" fontWeight={900} color="#0d47a1" mb={1}>
                Voice-Call Registration
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Enter your details to receive an interactive voice triage call.
              </Typography>
            </Box>

            <Stack spacing={3}>
              <TextField
                label="Full Name / पूर्ण नाव"
                value={patientForm.name}
                onChange={(e) => setPatientForm({ ...patientForm, name: e.target.value })}
                fullWidth
                InputProps={{ style: { fontSize: "1.2rem", fontWeight: 600 } }}
              />
              <TextField
                label="Age / वय"
                type="number"
                value={patientForm.age}
                onChange={(e) => setPatientForm({ ...patientForm, age: e.target.value })}
                fullWidth
                InputProps={{ style: { fontSize: "1.2rem", fontWeight: 600 } }}
              />
              <TextField
                select
                label="Gender / लिंग"
                value={patientForm.gender}
                onChange={(e) => setPatientForm({ ...patientForm, gender: e.target.value })}
                fullWidth
                InputProps={{ style: { fontSize: "1.2rem", fontWeight: 600 } }}
              >
                <MenuItem value="Male" sx={{ fontSize: "1.1rem" }}>Male / पुरुष</MenuItem>
                <MenuItem value="Female" sx={{ fontSize: "1.1rem" }}>Female / स्त्री</MenuItem>
                <MenuItem value="Other" sx={{ fontSize: "1.1rem" }}>Other / इतर</MenuItem>
              </TextField>
              <TextField
                label="Phone Number / फोन नंबर"
                placeholder="Include country code, e.g. +91XXXXXXXXXX"
                value={patientForm.phone}
                onChange={(e) => setPatientForm({ ...patientForm, phone: e.target.value })}
                fullWidth
                InputProps={{ style: { fontSize: "1.2rem", fontWeight: 600 } }}
              />

              <Button
                variant="contained"
                size="large"
                disabled={loading || !patientForm.name || !patientForm.age || !patientForm.gender || !patientForm.phone}
                onClick={handleRegisterAndCall}
                sx={{
                  py: 2.5,
                  fontSize: "1.25rem",
                  fontWeight: 800,
                  bgcolor: "#0d47a1",
                  borderRadius: 3,
                  textTransform: "none",
                  "&:hover": { bgcolor: "#0b3c8f" }
                }}
              >
                {loading ? <CircularProgress size={26} color="inherit" /> : "📞 Request Triage Call"}
              </Button>
            </Stack>
          </Paper>
        )}

        {/* STEP 1: Call in Progress */}
        {step === 1 && (
          <Paper elevation={4} sx={{ p: 5, maxWidth: 750, width: "100%", borderRadius: 4, bgcolor: "#fff", textAlign: "center" }}>
            <Box sx={{ position: "relative", display: "inline-block", mb: 3 }}>
              {/* Pulsing ring animation for call simulation */}
              <Box
                sx={{
                  position: "absolute",
                  top: -10,
                  left: -10,
                  right: -10,
                  bottom: -10,
                  border: "4px solid #2e7d32",
                  borderRadius: "50%",
                  animation: "pulse 1.8s infinite ease-in-out",
                  "@keyframes pulse": {
                    "0%": { transform: "scale(0.9)", opacity: 1 },
                    "100%": { transform: "scale(1.25)", opacity: 0 }
                  }
                }}
              />
              <PhoneInTalkIcon sx={{ fontSize: 90, color: "#2e7d32" }} />
            </Box>

            <Typography variant="h4" fontWeight={900} color="#2e7d32" mb={1}>
              Call in Progress...
            </Typography>
            <Typography variant="h6" color="text.secondary" mb={4}>
              Calling <strong>{patientForm.phone}</strong>. Please answer your phone and reply to the questions.
            </Typography>

            {/* Live Progress Checklist */}
            <TableContainer component={Paper} elevation={0} sx={{ border: "1px solid #e0e0e0", borderRadius: 3, mb: 4, overflow: "hidden" }}>
              <Table>
                <TableBody>
                  {QUESTIONS.map((qText, idx) => {
                    const ansRecord = triageAnswers.find((a) => a.question.includes(qText.split(" ")[0]));
                    const answered = !!ansRecord;
                    const val = ansRecord ? ansRecord.answer : "Waiting...";
                    
                    return (
                      <TableRow key={idx} sx={{ bgcolor: answered ? "#f1f8e9" : "#fff" }}>
                        <TableCell sx={{ fontSize: "1.1rem", fontWeight: 700, width: "70%" }}>
                          {idx + 1}. {qText}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: "1.1rem", fontWeight: 800, color: answered ? "#2e7d32" : "#9e9e9e" }}>
                          {answered ? `✔ ${val}` : "⏳ Calling..."}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>

            <Typography variant="body2" color="text.secondary" mb={3}>
              Answers will update live on this screen as you speak them.
            </Typography>

            <Button
              variant="outlined"
              color="error"
              size="large"
              onClick={reset}
              sx={{ px: 4, py: 1.5, fontSize: "1rem", fontWeight: 700, borderRadius: 2 }}
            >
              Cancel & Register New
            </Button>
          </Paper>
        )}

        {/* STEP 2: Call Completed */}
        {step === 2 && (
          <Paper elevation={4} sx={{ p: 5, maxWidth: 750, width: "100%", borderRadius: 4, bgcolor: "#fff", textAlign: "center" }}>
            <CheckCircleIcon sx={{ fontSize: 80, color: "#2e7d32", mb: 2 }} />
            <Typography variant="h4" fontWeight={900} color="#2e7d32" mb={1}>
              Voice Triage Completed!
            </Typography>
            <Typography variant="h6" color="text.secondary" mb={4}>
              All 4 triage responses have been recorded and logged successfully.
            </Typography>

            {/* Results Grid */}
            <TableContainer component={Paper} elevation={0} sx={{ border: "1px solid #e0e0e0", borderRadius: 3, mb: 4, overflow: "hidden" }}>
              <Table>
                <TableBody>
                  {triageAnswers.map((item, idx) => (
                    <TableRow key={idx} sx={{ "&:nth-of-type(odd)": { bgcolor: "#fcfcfc" } }}>
                      <TableCell sx={{ fontSize: "1.1rem", fontWeight: 700, width: "60%", textAlign: "left" }}>
                        Q: {item.question}
                      </TableCell>
                      <TableCell align="right" sx={{ fontSize: "1.1rem", fontWeight: 800, color: "#0d47a1" }}>
                        {item.answer}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Button
              variant="contained"
              size="large"
              onClick={reset}
              startIcon={<RefreshIcon />}
              sx={{
                py: 2,
                px: 6,
                fontSize: "1.15rem",
                fontWeight: 800,
                bgcolor: "#0d47a1",
                borderRadius: 3,
                textTransform: "none"
              }}
            >
              Register Another Patient
            </Button>
          </Paper>
        )}
      </Box>
    </Box>
  );
}
