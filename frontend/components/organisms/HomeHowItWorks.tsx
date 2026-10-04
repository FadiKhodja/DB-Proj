"use client";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import StepCard from "../molecules/StepCard";
import AssignmentIcon from "@mui/icons-material/Assignment";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import HistoryIcon from "@mui/icons-material/History";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import KeyIcon from "@mui/icons-material/Key";
import EventIcon from "@mui/icons-material/Event";

export default function HomeHowItWorks() {
  const steps = [
    {
      step: 1,
      totalSteps: 3,
      title: "New Guest Registration",
      description:
        "Fill in personal details, upload ID document, choose room and dates. System instantly checks availability and creates the stay.",
      icon: <AssignmentIcon fontSize="large" />,
    },
    {
      step: 2,
      totalSteps: 3,
      title: "Returning Guest Recognition",
      description:
        "Enter existing document number — the system finds the guest, preserves their history, and creates a new stay without duplicate records.",
      icon: <PersonAddIcon fontSize="large" />,
    },
    {
      step: 3,
      totalSteps: 3,
      title: "Seamless Check-out",
      description:
        "One click completes the stay, releases the room, and preserves the full history for future visits and reporting.",
      icon: <CheckCircleIcon fontSize="large" />,
      isLast: true,
    },
  ];

  return (
    <Container maxWidth="xl" component="section" aria-labelledby="how-it-works-title" sx={{ py: { xs: 8, sm: 12 }, px: { xs: 3, sm: 4 } }}>
      <Box textAlign="center" sx={{ mb: { xs: 6, sm: 8 }, maxWidth: 700, mx: "auto" }}>
        <Typography variant="overline" color="primary.main" fontWeight={600} gutterBottom component="div" sx={{ textTransform: "uppercase", letterSpacing: 2 }}>
          كيف يعمل
        </Typography>
        <Typography id="how-it-works-title" variant="h2" fontWeight={700} color="text.primary" gutterBottom sx={{ fontSize: { xs: "2rem", sm: "2.5rem" } }}>
          Simple, Smart Guest Management
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Designed for returning guests. Three steps from arrival to departure — no duplicates, no confusion.
        </Typography>
      </Box>

      <Stack direction={{ xs: "column", lg: "row" }} spacing={4} sx={{ position: "relative" }}>
        {steps.map((s, idx) => (
          <StepCard key={s.step} {...s} />
        ))}
      </Stack>

      <Box sx={{ mt: 10, textAlign: "center" }}>
        <Typography variant="h6" color="text.secondary" paragraph sx={{ fontWeight: 400 }}>
          Every stay builds a complete guest profile — identity docs, preferences, history.
        </Typography>
        <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap" sx={{ mt: 3 }}>
          {[
            { icon: <KeyIcon fontSize="small" />, label: "ID Verification" },
            { icon: <HistoryIcon fontSize="small" />, label: "Stay History" },
            { icon: <EventIcon fontSize="small" />, label: "Smart Scheduling" },
            { icon: <CheckCircleIcon fontSize="small" />, label: "Instant Check-out" },
          ].map((item, i) => (
            <Box
              key={i}
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.75,
                padding: "8px 16px",
                backgroundColor: "#ffffff",
                border: "1px solid #ebe8e1",
                borderRadius: 2,
                boxShadow: 1,
              }}
            >
              <Box sx={{ color: "#6f331a" }}>{item.icon}</Box>
              <Typography variant="body2" fontWeight={500} color="text.primary">
                {item.label}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>
    </Container>
  );
}