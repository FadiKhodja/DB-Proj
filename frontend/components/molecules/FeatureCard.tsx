"use client";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { ReactNode } from "react";

type AccentColor = "primary" | "secondary" | "tertiary";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  accentColor?: AccentColor;
}

const accentStyles: Record<AccentColor, { bg: string; color: string }> = {
  primary: { bg: "#fff5f0", color: "#6f331a" },
  secondary: { bg: "#f0f5ec", color: "#52634a" },
  tertiary: { bg: "#fff8f0", color: "#663a00" },
};

const defaultStyle = { bg: "#fcf9f2", color: "#6f331a" };

export default function FeatureCard({ icon, title, description, accentColor }: FeatureCardProps) {
  const style = accentColor ? accentStyles[accentColor] : defaultStyle;

  return (
    <Card variant="outlined" sx={{ height: "100%", transition: "transform 0.2s ease, box-shadow 0.2s ease", "&:hover": { transform: "translateY(-4px)", boxShadow: 4 } }}>
      <CardContent sx={{ pb: 4, pt: 4, px: { xs: 3, sm: 4 } }}>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 56,
            height: 56,
            borderRadius: 2,
            mb: 3,
            backgroundColor: style.bg,
            color: style.color,
          }}
        >
          {icon}
        </Box>
        <Typography variant="h6" fontWeight={700} color="text.primary" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}