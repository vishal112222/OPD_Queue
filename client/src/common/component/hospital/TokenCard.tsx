import { Box, Typography, Paper } from "@mui/material";

interface TokenCardProps {
  tokenNumber: number;
  doctorName?: string;
  department?: string;
  roomNumber?: string;
  patientsAhead?: number;
  estimatedWait?: string;
  large?: boolean;
}

export default function TokenCard({
  tokenNumber,
  doctorName,
  department,
  roomNumber,
  patientsAhead,
  estimatedWait,
  large = false,
}: TokenCardProps) {
  return (
    <Paper
      elevation={3}
      sx={{
        p: large ? 5 : 3,
        borderRadius: 3,
        textAlign: "center",
        bgcolor: "#1565C0",
        color: "#fff",
        maxWidth: large ? 520 : 400,
        mx: "auto",
      }}
    >
      <Typography variant={large ? "h5" : "body1"} sx={{ opacity: 0.9, mb: 1 }}>
        Your Token Number
      </Typography>
      <Typography
        variant={large ? "h1" : "h2"}
        fontWeight={800}
        sx={{ fontSize: large ? "6rem" : "4rem", lineHeight: 1 }}
      >
        {tokenNumber}
      </Typography>
      {doctorName && (
        <Typography variant={large ? "h6" : "body1"} sx={{ mt: 2, opacity: 0.95 }}>
          Dr. {doctorName}
        </Typography>
      )}
      {department && (
        <Typography variant="body1" sx={{ opacity: 0.9 }}>
          {department}
        </Typography>
      )}
      {roomNumber && (
        <Typography variant="body1" fontWeight={600} sx={{ mt: 0.5 }}>
          Room {roomNumber}
        </Typography>
      )}
      {(patientsAhead !== undefined || estimatedWait) && (
        <Box sx={{ mt: 3, pt: 2, borderTop: "1px solid rgba(255,255,255,0.3)" }}>
          {patientsAhead !== undefined && (
            <Typography variant="body1">Patients ahead: {patientsAhead}</Typography>
          )}
          {estimatedWait && (
            <Typography variant="body2" sx={{ opacity: 0.85, mt: 0.5 }}>
              Est. wait: {estimatedWait}
            </Typography>
          )}
        </Box>
      )}
    </Paper>
  );
}
