import { useState, useRef } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  Stack,
  Paper,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  CircularProgress,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import PersonIcon from "@mui/icons-material/Person";
import RefreshIcon from "@mui/icons-material/Refresh";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";

import useAxios from "../../../api/useAxios";
import {
  registerPatient,
  startTriage,
  answerTriage,
  completeTriage,
  joinQueue,
  QueueJoinResult,
  TriageQuestion,
} from "../../../api/hospital";
import AIChatCard from "../../../common/component/hospital/AIChatCard";
import TokenCard from "../../../common/component/hospital/TokenCard";
import { useTranslation } from "../../../common/hooks/translationContext";

export default function KioskWizard() {
  const axios = useAxios();
  const { language, setLanguage, t } = useTranslation();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [patientForm, setPatientForm] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    preferredLanguage: "ENGLISH",
  });

  const [visitId, setVisitId] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [recommendedDept, setRecommendedDept] = useState<{ name: string; id: string } | null>(null);
  const [triageQuestion, setTriageQuestion] = useState<TriageQuestion | null>(null);
  const [triageMessages, setTriageMessages] = useState<{ role: "ai" | "patient"; text: string }[]>([]);
  const [triageComplete, setTriageComplete] = useState(false);
  const [tokenResult, setTokenResult] = useState<QueueJoinResult | null>(null);

  // Aadhaar OCR states
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [ocrProcessing, setOcrProcessing] = useState(false);
  const [ocrData, setOcrData] = useState<{
    name: string;
    gender: string;
    dob: string;
    age: number;
    aadhaarNumber: string;
  } | null>(null);

  const STEPS = [
    // t("selectLanguage"),
    t("idMethod"),
    t("scanAadhaarCard"),
    t("verifyAadhaar"),
    t("patientDetails"),
    t("aiAssistant"),
    t("recDept"),
    t("tokenGen"),
  ];

  const next = () => setStep((s) => s + 1);

  const reset = () => {
    stopCamera();
    setStep(0);
    setVisitId("");
    setTokenResult(null);
    setTriageMessages([]);
    setTriageComplete(false);
    setOcrData(null);
    setPatientForm({ name: "", age: "", gender: "", phone: "", preferredLanguage: "ENGLISH" });
  };

  const startCamera = async () => {
    setError("");
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Camera access failed", err);
      setError("Unable to access camera. Please proceed with manual registration.");
      setStep(4); // Skip to manual form
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  const handleCapture = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        stopCamera();
        setOcrProcessing(true);
        setStep(3); // Go to processing & verification screen

        canvas.toBlob((blob) => {
          if (!blob) {
            setOcrProcessing(false);
            setError("Failed to capture image from stream.");
            return;
          }
          
          const formData = new FormData();
          formData.append("file", blob, "aadhaar.jpg");

          axios.post("/api/patients/ocr", formData, {
            headers: {
              "Content-Type": "multipart/form-data"
            }
          })
          .then((res) => {
            setOcrProcessing(false);
            if (res.data && res.data.success) {
              setOcrData({
                name: res.data.data.name,
                gender: res.data.data.gender,
                dob: res.data.data.dob,
                age: res.data.data.age,
                aadhaarNumber: res.data.data.aadhaarNumber,
              });
            } else {
              setOcrData(null);
              setError(res.data?.message || t("ocrFailed"));
            }
          })
          .catch((err) => {
            setOcrProcessing(false);
            setOcrData(null);
            console.error("OCR API error:", err);
            setError("OCR request failed. Please proceed with manual registration.");
          });
        }, "image/jpeg", 0.95);
      }
    }
  };

  const handleUseOcrData = () => {
    if (ocrData) {
      setPatientForm({
        ...patientForm,
        name: ocrData.name,
        age: ocrData.age.toString(),
        gender: ocrData.gender,
      });
    }
    setStep(4); // Advance to manual form page with data pre-filled
  };

  const handleRegister = async () => {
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
      setVisitId(res.data.visit.id);
      handleStartTriage(res.data.visit.id);
    } catch (err) {
      console.error(err);
      setError("Registration failed. Please check inputs and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleStartTriage = async (vId: string) => {
    setLoading(true);
    try {
      const res = await startTriage(axios, vId);
      const q = res.data.question as TriageQuestion;
      setTriageQuestion(q);
      setTriageMessages([{ role: "ai", text: q.text }]);
      setStep(5); // Go to health check
    } catch {
      setError("Could not start health check.");
    } finally {
      setLoading(false);
    }
  };

  const handleTriageAnswer = async (answer: string) => {
    setLoading(true);
    setTriageMessages((m) => [...m, { role: "patient", text: answer }]);
    try {
      const res = await answerTriage(axios, visitId, answer);
      if (res.data.isComplete) {
        setTriageComplete(true);
        const completeRes = await completeTriage(axios, visitId);
        const dept = completeRes.data.recommendedDepartment;
        setRecommendedDept({ name: dept.name, id: dept.id });
        setDepartmentId(dept.id);
        setStep(6); // Go to department recommended screen
      } else if (res.data.nextQuestion) {
        const q = res.data.nextQuestion as TriageQuestion;
        setTriageQuestion(q);
        setTriageMessages((m) => [...m, { role: "ai", text: q.text }]);
      }
    } catch {
      setError("Could not save answer.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateToken = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await joinQueue(axios, { visitId, departmentId });
      setTokenResult(res.data);
      setStep(7); // Go to final token generated screen
    } catch {
      setError("Token generation failed. Please contact reception.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#fff", display: "flex", flexDirection: "column" }}>
      {/* Kiosk Header */}
      <Box sx={{ bgcolor: "#0d47a1", color: "#fff", py: 2, px: 3, textAlign: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
        <Typography variant="h4" fontWeight={900} letterSpacing={0.5}>
          GOVERNMENT DISTRICT HOSPITAL
        </Typography>
        <Typography variant="subtitle1" fontWeight={500} sx={{ opacity: 0.85 }}>
          सार्वजनिक जिल्हा रुग्णालय · OPD Kiosk
        </Typography>
      </Box>

      {/* Stepper Progress */}
      <Box sx={{ px: 4, py: 3, borderBottom: "1px solid #e0e0e0", display: { xs: "none", md: "block" } }}>
        <Stepper activeStep={step} alternativeLabel>
          {STEPS.map((label) => (
            <Step key={label}>
              <StepLabel sx={{ "& .MuiStepLabel-label": { fontWeight: 700 } }}>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>

      {/* Main Container */}
      <Box sx={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", p: 4 }}>
        {error && (
          <Paper elevation={0} sx={{ position: "absolute", top: 110, p: 1.5, bgcolor: "#ffebee", border: "1px solid #f44336", borderRadius: 2, display: "flex", alignItems: "center", gap: 1 }}>
            <ErrorOutlineIcon color="error" />
            <Typography color="error.dark" fontWeight={700}>{error}</Typography>
          </Paper>
        )}

        {/* STEP 0: Language Selection */}
        {step === 0 && (
          <Paper elevation={4} sx={{ p: 5, textAlign: "center", maxWidth: 650, width: "100%", borderRadius: 4, border: "1px solid rgba(0,0,0,0.06)" }}>
            <LocalHospitalIcon sx={{ fontSize: 90, color: "#0d47a1", mb: 3 }} />
            <Typography variant="h3" fontWeight={900} color="#0d47a1" mb={1}>
              WELCOME / स्वागत आहे
            </Typography>
            <Typography variant="body1" color="text.secondary" mb={4} sx={{ fontSize: "1.1rem" }}>
              Please select your preferred language to begin OPD registration.
              <br />
              कृपया नोंदणी सुरू करण्यासाठी आपली भाषा निवडा.
            </Typography>

            <Grid container spacing={3} mb={4}>
              <Grid item xs={12} sm={6}>
                <Card
                  onClick={() => setLanguage("en")}
                  sx={{
                    p: 2,
                    cursor: "pointer",
                    borderRadius: 3,
                    border: language === "en" ? "3px solid #0d47a1" : "1px solid #e0e0e0",
                    bgcolor: language === "en" ? "#e3f2fd" : "#fff",
                    transition: "transform 0.2s",
                    "&:hover": { transform: "translateY(-4px)" }
                  }}
                >
                  <CardContent>
                    <Typography variant="h1" sx={{ fontSize: "3rem", m: 0 }}>🇮🇳</Typography>
                    <Typography variant="h5" fontWeight={800} mt={1} color={language === "en" ? "#0d47a1" : "#333"}>
                      English
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Card
                  onClick={() => setLanguage("mr")}
                  sx={{
                    p: 2,
                    cursor: "pointer",
                    borderRadius: 3,
                    border: language === "mr" ? "3px solid #0d47a1" : "1px solid #e0e0e0",
                    bgcolor: language === "mr" ? "#e3f2fd" : "#fff",
                    transition: "transform 0.2s",
                    "&:hover": { transform: "translateY(-4px)" }
                  }}
                >
                  <CardContent>
                    <Typography variant="h1" sx={{ fontSize: "3rem", m: 0 }}>🇮🇳</Typography>
                    <Typography variant="h5" fontWeight={800} mt={1} color={language === "mr" ? "#0d47a1" : "#333"}>
                      मराठी
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            <Button
              variant="contained"
              size="large"
              onClick={next}
              sx={{ py: 2.5, px: 6, fontSize: "1.3rem", fontWeight: 800, bgcolor: "#0d47a1", borderRadius: 3, width: "100%" }}
            >
              {t("continue")}
            </Button>
          </Paper>
        )}

        {/* STEP 1: Patient Identification Option */}
        {step === 1 && (
          <Paper elevation={4} sx={{ p: 5, textAlign: "center", maxWidth: 650, width: "100%", borderRadius: 4 }}>
            <Typography variant="h3" fontWeight={900} color="#0d47a1" mb={2}>
              {t("idMethod")}
            </Typography>
            <Typography variant="h6" color="text.secondary" mb={4}>
              Select registration method. Scanning Aadhaar will fill details automatically.
            </Typography>

            <Stack spacing={3}>
              <Button
                variant="contained"
                size="large"
                startIcon={<CameraAltIcon />}
                onClick={() => {
                  setStep(2);
                  startCamera();
                }}
                sx={{ py: 3, fontSize: "1.3rem", fontWeight: 800, bgcolor: "#2e7d32", borderRadius: 3, "&:hover": { bgcolor: "#1b5e20" } }}
              >
                {t("scanAadhaarCard")}
              </Button>

              <Button
                variant="outlined"
                size="large"
                startIcon={<PersonIcon />}
                onClick={() => {
                  setStep(4); // Directly to manual entry form
                }}
                sx={{ py: 3, fontSize: "1.3rem", fontWeight: 800, color: "#0d47a1", borderColor: "#0d47a1", borderWidth: 2, borderRadius: 3 }}
              >
                {t("manualReg")}
              </Button>
            </Stack>

            <Button
              startIcon={<KeyboardBackspaceIcon />}
              onClick={() => setStep(0)}
              sx={{ mt: 3, fontWeight: 700 }}
            >
              {t("back")}
            </Button>
          </Paper>
        )}

        {/* STEP 2: Camera Capture Aadhaar UI */}
        {step === 2 && (
          <Paper elevation={4} sx={{ p: 4, maxWidth: 800, width: "100%", borderRadius: 4, textAlign: "center" }}>
            <Typography variant="h4" fontWeight={800} color="#0d47a1" mb={1}>
              {t("scanAadhaarCard")}
            </Typography>
            <Typography variant="body1" color="text.secondary" mb={3}>
              {t("placeAadhaar")}
            </Typography>

            <Box sx={{ position: "relative", width: "100%", maxWidth: 640, mx: "auto", borderRadius: 3, overflow: "hidden", border: "4px solid #0d47a1", bgcolor: "#000" }}>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                style={{ width: "100%", display: "block" }}
              />

              {/* Overlay visual frame */}
              <Box sx={{
                position: "absolute",
                top: "10%",
                left: "5%",
                right: "5%",
                bottom: "10%",
                border: "3px dashed #4caf50",
                borderRadius: 2,
                pointerEvents: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "rgba(0, 0, 0, 0.2)"
              }}>
                <Typography variant="h6" color="#4caf50" sx={{ bgcolor: "rgba(0,0,0,0.75)", px: 2, py: 0.5, borderRadius: 1 }}>
                  ALIGN AADHAAR CARD HERE
                </Typography>
              </Box>
            </Box>

            <Stack direction="row" spacing={3} justifyContent="center" mt={4}>
              <Button
                variant="contained"
                size="large"
                startIcon={<CameraAltIcon />}
                onClick={handleCapture}
                sx={{ py: 2, px: 5, fontSize: "1.1rem", fontWeight: 800, bgcolor: "#d32f2f", borderRadius: 3 }}
              >
                {t("capture")}
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => {
                  stopCamera();
                  setStep(1);
                }}
                sx={{ py: 2, px: 4, fontSize: "1.1rem", fontWeight: 700, borderRadius: 3 }}
              >
                {t("back")}
              </Button>
            </Stack>
          </Paper>
        )}

        {/* STEP 3: OCR Reading Loader & Result Verification */}
        {step === 3 && (
          <Paper elevation={4} sx={{ p: 5, maxWidth: 600, width: "100%", borderRadius: 4, textAlign: "center" }}>
            {ocrProcessing ? (
              <Box sx={{ py: 6 }}>
                <CircularProgress size={80} sx={{ mb: 4, color: "#0d47a1" }} />
                <Typography variant="h4" fontWeight={800} mb={1}>
                  {t("readingAadhaar")}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {t("pleaseWait")}
                </Typography>
              </Box>
            ) : ocrData ? (
              <Box>
                <CheckCircleIcon sx={{ fontSize: 72, color: "#4caf50", mb: 2 }} />
                <Typography variant="h4" fontWeight={900} color="#2e7d32" mb={1}>
                  {t("ocrSuccess")}
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={4}>
                  {t("verifyAadhaar")}
                </Typography>

                <Box sx={{ bgcolor: "#f5f5f5", p: 3, borderRadius: 3, border: "1px solid #e0e0e0", textAlign: "left", mb: 4 }}>
                  <Grid container spacing={2}>
                    <Grid item xs={4}>
                      <Typography color="text.secondary" fontWeight={700}>{t("fullName")}:</Typography>
                    </Grid>
                    <Grid item xs={8}>
                      <Typography fontWeight={700} color="#333">{ocrData.name}</Typography>
                    </Grid>

                    <Grid item xs={4}>
                      <Typography color="text.secondary" fontWeight={700}>{t("gender")}:</Typography>
                    </Grid>
                    <Grid item xs={8}>
                      <Typography fontWeight={700} color="#333">{ocrData.gender}</Typography>
                    </Grid>

                    <Grid item xs={4}>
                      <Typography color="text.secondary" fontWeight={700}>{t("dob")}:</Typography>
                    </Grid>
                    <Grid item xs={8}>
                      <Typography fontWeight={700} color="#333">{ocrData.dob}</Typography>
                    </Grid>

                    <Grid item xs={4}>
                      <Typography color="text.secondary" fontWeight={700}>{t("age")}:</Typography>
                    </Grid>
                    <Grid item xs={8}>
                      <Typography fontWeight={700} color="#333">{ocrData.age}</Typography>
                    </Grid>

                    <Grid item xs={4}>
                      <Typography color="text.secondary" fontWeight={700}>{t("aadhaarNum")}:</Typography>
                    </Grid>
                    <Grid item xs={8}>
                      <Typography fontWeight={700} color="#333" letterSpacing={1}>{ocrData.aadhaarNumber}</Typography>
                    </Grid>
                  </Grid>
                </Box>

                <Stack direction="row" spacing={3}>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={handleUseOcrData}
                    sx={{ py: 2, flex: 1, fontSize: "1.1rem", fontWeight: 800, bgcolor: "#0d47a1", borderRadius: 3 }}
                  >
                    {t("useInfo")}
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => {
                      setStep(2);
                      startCamera();
                    }}
                    sx={{ py: 2, flex: 1, fontSize: "1.1rem", fontWeight: 700, borderRadius: 3 }}
                  >
                    {t("retake")}
                  </Button>
                </Stack>
              </Box>
            ) : (
              <Box>
                <ErrorOutlineIcon sx={{ fontSize: 72, color: "#d32f2f", mb: 2 }} />
                <Typography variant="h4" fontWeight={900} color="#d32f2f" mb={2}>
                  {t("ocrFailed")}
                </Typography>

                <Stack spacing={3} mt={4}>
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<RefreshIcon />}
                    onClick={() => {
                      setStep(2);
                      startCamera();
                    }}
                    sx={{ py: 2, fontSize: "1.1rem", fontWeight: 800, bgcolor: "#0d47a1", borderRadius: 3 }}
                  >
                    {t("retry")}
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    startIcon={<PersonIcon />}
                    onClick={() => setStep(4)}
                    sx={{ py: 2, fontSize: "1.1rem", fontWeight: 700, borderRadius: 3 }}
                  >
                    {t("manualEntry")}
                  </Button>
                </Stack>
              </Box>
            )}
          </Paper>
        )}

        {/* STEP 4: Kiosk Patient Registration Form */}
        {step === 4 && (
          <Paper elevation={4} sx={{ p: 5, maxWidth: 650, width: "100%", borderRadius: 4 }}>
            <Typography variant="h3" fontWeight={900} color="#0d47a1" mb={3}>
              {t("patientDetails")}
            </Typography>
            <Stack spacing={3}>
              <TextField
                label={t("fullName")}
                value={patientForm.name}
                onChange={(e) => setPatientForm({ ...patientForm, name: e.target.value })}
                fullWidth
                InputProps={{ style: { fontSize: "1.25rem", fontWeight: 600 } }}
              />
              <TextField
                label={t("age")}
                type="number"
                value={patientForm.age}
                onChange={(e) => setPatientForm({ ...patientForm, age: e.target.value })}
                fullWidth
                InputProps={{ style: { fontSize: "1.25rem", fontWeight: 600 } }}
              />
              <TextField
                select
                label={t("gender")}
                value={patientForm.gender}
                onChange={(e) => setPatientForm({ ...patientForm, gender: e.target.value })}
                fullWidth
                InputProps={{ style: { fontSize: "1.25rem", fontWeight: 600 } }}
              >
                <MenuItem value="Male" sx={{ fontSize: "1.2rem" }}>{t("male")}</MenuItem>
                <MenuItem value="Female" sx={{ fontSize: "1.2rem" }}>{t("female")}</MenuItem>
                <MenuItem value="Other" sx={{ fontSize: "1.2rem" }}>{t("other")}</MenuItem>
              </TextField>
              <TextField
                label={t("phone")}
                value={patientForm.phone}
                onChange={(e) => setPatientForm({ ...patientForm, phone: e.target.value })}
                fullWidth
                placeholder="Enter 10-digit number"
                InputProps={{ style: { fontSize: "1.25rem", fontWeight: 600 } }}
              />

              <Button
                variant="contained"
                size="large"
                disabled={loading || !patientForm.name || !patientForm.age || !patientForm.gender || !patientForm.phone}
                onClick={handleRegister}
                sx={{ py: 2.5, fontSize: "1.25rem", fontWeight: 800, bgcolor: "#0d47a1", borderRadius: 3 }}
              >
                {t("next")}
              </Button>

              <Button
                startIcon={<KeyboardBackspaceIcon />}
                onClick={() => setStep(1)}
                sx={{ fontWeight: 700 }}
              >
                {t("back")}
              </Button>
            </Stack>
          </Paper>
        )}

        {/* STEP 5: AI Health Assistant chatbot */}
        {step === 5 && triageQuestion && (
          <Box sx={{ width: "100%", maxWidth: 750 }}>
            <Typography variant="h3" fontWeight={900} textAlign="center" mb={3} color="#0d47a1">
              {t("aiAssistant")}
            </Typography>
            <AIChatCard
              question={triageComplete ? "" : triageQuestion.text}
              options={
                triageComplete
                  ? undefined
                  : triageQuestion.options?.length
                    ? triageQuestion.options
                    : ["Tooth pain", "Knee pain", "Eye problem", "Ear pain", "Chest pain", "Headache"]
              }
              messages={triageMessages}
              onSelect={handleTriageAnswer}
              loading={loading}
            />
          </Box>
        )}

        {/* STEP 6: Recommended Department */}
        {step === 6 && recommendedDept && (
          <Paper elevation={4} sx={{ p: 5, maxWidth: 650, width: "100%", textAlign: "center", borderRadius: 4 }}>
            <Typography variant="h3" fontWeight={900} color="#0d47a1" mb={2}>
              {t("recDept")}
            </Typography>
            <Typography variant="h2" color="#d32f2f" fontWeight={900} mb={3}>
              {recommendedDept.name}
            </Typography>
            <Typography variant="body1" color="text.secondary" mb={4} sx={{ fontSize: "1.1rem" }}>
              {t("deptSub")}
            </Typography>
            <Button
              variant="contained"
              size="large"
              sx={{ py: 2.5, fontSize: "1.3rem", fontWeight: 800, width: "100%", bgcolor: "#0d47a1", borderRadius: 3 }}
              disabled={loading}
              onClick={handleGenerateToken}
            >
              {t("genToken")}
            </Button>
          </Paper>
        )}

        {/* STEP 7: Token Generated */}
        {step === 7 && tokenResult && (
          <Box sx={{ textAlign: "center", width: "100%", maxWidth: 600 }}>
            <TokenCard
              large
              tokenNumber={tokenResult.tokenNumber}
              doctorName={tokenResult.doctorName}
              department={tokenResult.department}
              roomNumber={tokenResult.roomNumber}
              patientsAhead={Math.max(0, tokenResult.tokenNumber - 1)}
              estimatedWait={`~${Math.max(0, tokenResult.tokenNumber - 1) * 5} min`}
            />
            <Button
              variant="contained"
              size="large"
              onClick={reset}
              sx={{ mt: 5, py: 2.5, px: 8, fontSize: "1.25rem", fontWeight: 800, bgcolor: "#0d47a1", borderRadius: 3 }}
            >
              {t("finish")}
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
}
