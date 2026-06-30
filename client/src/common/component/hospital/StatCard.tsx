import { Box, Typography, Paper } from "@mui/material";
import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  color?: string;
}

export default function StatCard({ title, value, icon, color = "#1565C0" }: StatCardProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: "16px",
        border: "1px solid #E2E8F0",
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: 2.5,
        bgcolor: "#FFFFFF",
        boxShadow: "0 1px 3px rgba(16, 24, 40, 0.05), 0 1px 2px rgba(16, 24, 40, 0.03)",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 12px 20px -4px rgba(16, 24, 40, 0.08), 0 4px 12px -2px rgba(16, 24, 40, 0.03)",
          borderColor: "#CBD5E1",
        },
      }}
    >
      {icon && (
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: "12px",
            bgcolor: `${color}0A`,
            color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 24,
            border: `1px solid ${color}1A`,
            boxShadow: `inset 0 0 8px ${color}0D`,
            transition: "all 0.3s ease",
          }}
        >
          {icon}
        </Box>
      )}
      <Box sx={{ flex: 1 }}>
        <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ letterSpacing: "0.2px", mb: 0.5, textTransform: "uppercase", fontSize: "0.75rem", color: "#64748B" }}>
          {title}
        </Typography>
        <Typography variant="h4" fontWeight={800} color="#0F172A">
          {value}
        </Typography>
      </Box>
    </Paper>
  );
}
