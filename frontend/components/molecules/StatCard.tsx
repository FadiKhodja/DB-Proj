"use client";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { ReactNode } from "react";

interface StatCardProps {
  value: string | number;
  label: string;
  icon?: ReactNode;
  trend?: { value: string; positive: boolean };
}

export default function StatCard({ value, label, icon, trend }: StatCardProps) {
  return (
    <Box textAlign="center" sx={{ py: 2 }}>
      {icon && (
        <Box sx={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 48, height: 48, borderRadius: 2, backgroundColor: "#fff5f0", color: "#6f331a", mx: "auto", mb: 2 }}>
          {icon}
        </Box>
      )}
      <Typography variant="h3" fontWeight={700} color="text.primary" component="span">
        {value}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ display: "block", mt: 1, fontWeight: 500 }}>
        {label}
      </Typography>
      {trend && (
        <Typography
          variant="caption"
          sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mt: 1, color: trend.positive ? "#3a4a33" : "#93000a", fontWeight: 500 }}
        >
          {trend.positive ? "▲" : "▼"} {trend.value}
        </Typography>
      )}
    </Box>
  );
}