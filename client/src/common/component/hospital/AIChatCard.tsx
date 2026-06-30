import { Box, Typography, Paper, Button, Stack } from "@mui/material";

interface AIChatCardProps {
  question: string;
  options?: string[];
  onSelect: (answer: string) => void;
  messages: { role: "ai" | "patient"; text: string }[];
  loading?: boolean;
}

export default function AIChatCard({
  question,
  options,
  onSelect,
  messages,
  loading,
}: AIChatCardProps) {
  return (
    <Box sx={{ maxWidth: 720, mx: "auto", width: "100%" }}>
      <Stack spacing={2} sx={{ mb: 3, maxHeight: 360, overflowY: "auto" }}>
        {messages.map((msg, i) => (
          <Box
            key={i}
            sx={{
              alignSelf: msg.role === "ai" ? "flex-start" : "flex-end",
              maxWidth: "85%",
            }}
          >
            <Paper
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: msg.role === "ai" ? "#E3F2FD" : "#1565C0",
                color: msg.role === "ai" ? "#1A237E" : "#fff",
              }}
            >
              <Typography variant="body1" fontSize="1.125rem">
                {msg.text}
              </Typography>
            </Paper>
          </Box>
        ))}
      </Stack>

      {question && (
        <Paper sx={{ p: 3, borderRadius: 2, border: "1px solid #BBDEFB" }}>
          <Typography variant="h6" fontWeight={600} color="#1565C0" mb={2}>
            {question}
          </Typography>
          <Stack spacing={1.5}>
            {options?.map((opt) => (
              <Button
                key={opt}
                variant="outlined"
                size="large"
                disabled={loading}
                onClick={() => onSelect(opt)}
                sx={{
                  py: 2,
                  fontSize: "1.125rem",
                  borderColor: "#1565C0",
                  color: "#1565C0",
                  "&:hover": { bgcolor: "#E3F2FD", borderColor: "#0D47A1" },
                }}
              >
                {opt}
              </Button>
            ))}
          </Stack>
        </Paper>
      )}
    </Box>
  );
}
