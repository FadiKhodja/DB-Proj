"use client";
import { useT } from "@/hooks/useLocale";
import AssignmentIcon from "@mui/icons-material/Assignment";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import HistoryIcon from "@mui/icons-material/History";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import KeyIcon from "@mui/icons-material/Key";
import EventIcon from "@mui/icons-material/Event";
import StepCard from "@/components/molecules/StepCard";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";

export default function HomeHowItWorks() {
  const { t } = useT();

  const steps = [
    {
      step: 1,
      totalSteps: 3,
      title: t("step1Title"),
      description: t("step1Desc"),
      icon: <AssignmentIcon fontSize="large" />,
    },
    {
      step: 2,
      totalSteps: 3,
      title: t("step2Title"),
      description: t("step2Desc"),
      icon: <PersonAddIcon fontSize="large" />,
    },
    {
      step: 3,
      totalSteps: 3,
      title: t("step3Title"),
      description: t("step3Desc"),
      icon: <CheckCircleIcon fontSize="large" />,
      isLast: true,
    },
  ];

  return (
    <Container maxWidth="xl" component="section" aria-labelledby="how-it-works-title" sx={{ py: { xs: 8, sm: 12 }, px: { xs: 3, sm: 4 } }}>
      <Box textAlign="center" sx={{ mb: { xs: 6, sm: 8 }, maxWidth: 700, mx: "auto" }}>
        <Typography variant="overline" color="primary.main" fontWeight={600} gutterBottom component="div" sx={{ textTransform: "uppercase", letterSpacing: 2 }}>
          {t("howItWorks")}
        </Typography>
        <Typography id="how-it-works-title" variant="h2" fontWeight={700} color="text.primary" gutterBottom sx={{ fontSize: { xs: "2rem", sm: "2.5rem" } }}>
          {t("simpleSmartManagement")}
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          {t("forReturningGuests")}
        </Typography>
      </Box>

      <Stack direction={{ xs: "column", lg: "row" }} spacing={4} sx={{ position: "relative" }}>
        {steps.map((s, idx) => (
          <StepCard key={s.step} {...s} />
        ))}
      </Stack>

      <Box sx={{ mt: 10, textAlign: "center" }}>
        <Typography variant="h6" color="text.secondary" paragraph sx={{ fontWeight: 400 }}>
          {t("everyStayBuildsProfile")}
        </Typography>
        <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap" sx={{ mt: 3 }}>
          {[
            { icon: <KeyIcon fontSize="small" />, label: t("idVerification") },
            { icon: <HistoryIcon fontSize="small" />, label: t("stayHistory") },
            { icon: <EventIcon fontSize="small" />, label: t("smartScheduling") },
            { icon: <CheckCircleIcon fontSize="small" />, label: t("instantCheckout") },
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