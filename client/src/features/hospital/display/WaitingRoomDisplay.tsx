import { useCallback, useEffect, useState } from "react";
import { Box, Typography, Grid, Paper } from "@mui/material";
import useAxios from "../../../api/useAxios";
import { getLiveDisplay, DisplayDoctor } from "../../../api/hospital";
import { useQueueSocket } from "../../../common/hooks/useQueueSocket";
import WaitingRoomCard from "../../../common/component/hospital/WaitingRoomCard";
import { LoadingState, ErrorState } from "../../../common/component/hospital/PageStates";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

export default function WaitingRoomDisplay() {
  const axios = useAxios();
  const [doctors, setDoctors] = useState<DisplayDoctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [time, setTime] = useState(new Date());

  const load = useCallback(async () => {
    try {
      const res = await getLiveDisplay(axios);
      setDoctors(res.data);
      setError("");
    } catch {
      setError("Unable to load display data");
    } finally {
      setLoading(false);
    }
  }, [axios]);

  useEffect(() => {
    load();
    const clock = setInterval(() => setTime(new Date()), 1000);
    const poll = setInterval(load, 30000);
    return () => {
      clearInterval(clock);
      clearInterval(poll);
    };
  }, [load]);

  useQueueSocket(undefined, () => {
    load();
  });

  if (loading) return <LoadingState message="Loading display..." />;
  if (error) return <ErrorState message={error} />;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #051839 0%, #0c2d64 50%, #0d47a1 100%)",
        color: "#fff",
        p: 4
      }}
    >
      {/* Top Banner Board */}
      <Paper
        elevation={6}
        sx={{
          bgcolor: "rgba(255, 255, 255, 0.08)",
          backdropFilter: "blur(12px)",
          borderRadius: 4,
          p: 3,
          mb: 4,
          border: "1px solid rgba(255, 255, 255, 0.15)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <LocalHospitalIcon sx={{ fontSize: 56, color: "#fff" }} />
          <Box>
            <Typography variant="h3" fontWeight={900} color="#fff" sx={{ letterSpacing: 0.5 }}>
              GOVERNMENT DISTRICT HOSPITAL
            </Typography>
            <Typography variant="subtitle1" fontWeight={600} sx={{ color: "rgba(255, 255, 255, 0.8)" }}>
              जिल्हा रुग्णालय ओपीडी विभाग · Live OPD Display Board
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, bgcolor: "rgba(255, 255, 255, 0.15)", px: 3, py: 1.5, borderRadius: 3 }}>
          <AccessTimeIcon sx={{ fontSize: "1.8rem" }} />
          <Typography variant="h4" fontWeight={800}>
            {time.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
          </Typography>
        </Box>
      </Paper>

      {doctors.length === 0 ? (
        <Box sx={{ py: 10, textAlign: "center" }}>
          <Typography variant="h4" fontWeight={700} sx={{ opacity: 0.8 }}>
            No active doctor clinics running at this moment.
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={4}>
          {doctors.map((doc, i) => (
            <Grid item xs={12} md={6} lg={4} key={`${doc.doctorName}-${doc.roomNumber}-${i}`}>
              <WaitingRoomCard
                doctorName={doc.doctorName}
                roomNumber={doc.roomNumber}
                department={doc.department}
                currentToken={doc.currentToken}
                nextTokens={doc.nextTokens}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
