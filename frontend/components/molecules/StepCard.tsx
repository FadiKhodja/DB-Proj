"use client";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { ReactNode } from "react";

interface StepCardProps {
  step: number;
  totalSteps: number;
  title: string;
  description: string;
  icon: ReactNode;
  isLast?: boolean;
}

export default function StepCard({ step, totalSteps, title, description, icon, isLast }: StepCardProps) {
  return (
    <Box sx={{ position: "relative", px: 1, flex: 1, minWidth: 280 }}>
      <Box sx={{ position: "relative", zIndex: 2 }}>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 64,
            height: 64,
            borderRadius: "50%",
            mb: 3,
            mx: "auto",
            background: "linear-gradient(135deg, #6f331a 0%, #8c4a2f 100%)",
            color: "#fff",
            boxShadow: "0 8px 24px rgba(111,51,26,0.3)",
            position: "relative",
            zIndex: 2,
          }}
        >
          <Typography variant="h5" fontWeight={700}>
            {step}
          </Typography>
        </Box>
        <Typography variant="h6" fontWeight={700} color="text.primary" textAlign="center" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body1" color="text.secondary" textAlign="center" paragraph>
          {description}
        </Typography>
      </Box>

      <Box
        sx={{
          position: "absolute",
          top: 32,
          left: "50%",
          width: "100%",
          height: 2,
          background: "linear-gradient(90deg, #ebe8e1 50%, transparent 50%)",
          backgroundSize: "20px 2px",
          backgroundRepeat: "repeat-x",
          zIndex: 1,
          opacity: isLast ? 0 : 1,
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: 12,
          height: 12,
          borderRadius: "50%",
          backgroundColor: step === totalSteps ? "#6f331a" : "#fcf9f2",
          border: `3px solid ${step === totalSteps ? "#6f331a" : "#ebe8e1"}`,
          zIndex: 2,
        }}
      />
    </Box>
  );
}