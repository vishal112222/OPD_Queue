import { Box, Typography, Paper } from "@mui/material";

interface WaitingRoomCardProps {
  doctorName: string;
  roomNumber: string;
  department: string;
  currentToken: number;
  nextTokens: number[];
}

export default function WaitingRoomCard({
  doctorName,
  roomNumber,
  department,
  currentToken,
  nextTokens,
}: WaitingRoomCardProps) {
  return (
    <Paper
      elevation={4}
      sx={{
        borderRadius: 3,
        overflow: "hidden",
        border: "1px solid rgba(21, 101, 192, 0.2)",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 12px 24px rgba(0,0,0,0.15)",
        },
      }}
    >
      {/* High contrast Room Header */}
      <Box
        sx={{
          bgcolor: "#0d47a1",
          color: "#fff",
          py: 2,
          px: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h5" fontWeight={800}>
          ROOM {roomNumber}
        </Typography>
        <Typography
          variant="subtitle2"
          sx={{
            bgcolor: "rgba(255,255,255,0.2)",
            px: 1.5,
            py: 0.5,
            borderRadius: 1,
            fontWeight: 700,
          }}
        >
          {department}
        </Typography>
      </Box>

      <Box sx={{ p: 3, flex: 1, display: "flex", flexDirection: "column" }}>
        <Typography variant="h6" fontWeight={700} color="#333" mb={2}>
          Dr. {doctorName}
        </Typography>

        {/* Big Token Display Area */}
        <Box
          sx={{
            my: 1,
            p: 3,
            bgcolor: "#f5f5f5",
            borderRadius: 2,
            textAlign: "center",
            border: "1px solid #e0e0e0",
          }}
        >
          <Typography
            variant="caption"
            color="text.secondary"
            fontWeight={800}
            sx={{ letterSpacing: 1 }}
          >
            NOW SERVING
          </Typography>
          <Typography
            variant="h1"
            fontWeight={900}
            color="#d32f2f"
            sx={{ fontSize: "5rem", mt: 1, lineHeight: 1 }}
          >
            {currentToken ? `Token ${currentToken}` : "IDLE"}
          </Typography>
        </Box>

        {/* Next Patients Queue */}
        <Box sx={{ mt: 3 }}>
          <Typography
            variant="caption"
            fontWeight={800}
            color="text.secondary"
            mb={1.5}
            sx={{ display: "block", letterSpacing: 1 }}
          >
            WAITING QUEUE (NEXT)
          </Typography>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            {nextTokens && nextTokens.length > 0 ? (
              nextTokens.map((t) => (
                <Box
                  key={t}
                  sx={{
                    px: 2.5,
                    py: 1,
                    bgcolor: "#e3f2fd",
                    borderRadius: 1.5,
                    border: "1px solid #bbdefb",
                    minWidth: 54,
                    textAlign: "center",
                  }}
                >
                  <Typography variant="body1" fontWeight={800} color="#0d47a1">
                    {t}
                  </Typography>
                </Box>
              ))
            ) : (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontStyle: "italic" }}
              >
                No patients waiting
              </Typography>
            )}
          </Box>
        </Box>
      </Box>
    </Paper>
  );
}
