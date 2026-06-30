import { Box, CircularProgress, Typography } from "@mui/material";

interface PageStateProps {
  message?: string;
}

export function LoadingState({ message = "Loading..." }: PageStateProps) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", py: 8, gap: 2 }}>
      <CircularProgress size={48} />
      <Typography color="text.secondary">{message}</Typography>
    </Box>
  );
}

export function EmptyState({ message = "No data available" }: PageStateProps) {
  return (
    <Box sx={{ textAlign: "center", py: 8 }}>
      <Typography variant="h6" color="text.secondary">
        {message}
      </Typography>
    </Box>
  );
}

export function ErrorState({ message = "Something went wrong. Please try again." }: PageStateProps) {
  return (
    <Box sx={{ textAlign: "center", py: 8 }}>
      <Typography variant="h6" color="error">
        {message}
      </Typography>
    </Box>
  );
}
