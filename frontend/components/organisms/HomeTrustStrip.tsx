"use client";
import { useT } from "@/hooks/useLocale";
import FeatureCard from "@/components/molecules/FeatureCard";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import ShieldIcon from "@mui/icons-material/Shield";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import GroupIcon from "@mui/icons-material/Group";
import LocalLaundryServiceIcon from "@mui/icons-material/LocalLaundryService";
import WifiIcon from "@mui/icons-material/Wifi";
import HotelIcon from "@mui/icons-material/Hotel";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import Stack from "@mui/material/Stack";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const trustItems = [
  {
    icon: <VerifiedUserIcon fontSize="large" />,
    title: "verifiedGuestIdentity",
    description: "verifiedGuestIdentityDesc",
    accentColor: "primary" as const,
  },
  {
    icon: <ShieldIcon fontSize="large" />,
    title: "returningGuestPriority",
    description: "returningGuestPriorityDesc",
    accentColor: "secondary" as const,
  },
  {
    icon: <AccessTimeIcon fontSize="large" />,
    title: "reception247",
    description: "reception247Desc",
    accentColor: "tertiary" as const,
  },
  {
    icon: <GroupIcon fontSize="large" />,
    title: "familyFriendlyRooms",
    description: "familyFriendlyRoomsDesc",
    accentColor: "primary" as const,
  },
  {
    icon: <WifiIcon fontSize="large" />,
    title: "freeHighSpeedWifi",
    description: "freeHighSpeedWifiDesc",
    accentColor: "secondary" as const,
  },
  {
    icon: <LocalLaundryServiceIcon fontSize="large" />,
    title: "dailyHousekeeping",
    description: "dailyHousekeepingDesc",
    accentColor: "tertiary" as const,
  },
  {
    icon: <HotelIcon fontSize="large" />,
    title: "airConditioningFeature",
    description: "airConditioningDesc",
    accentColor: "primary" as const,
  },
  {
    icon: <DirectionsCarIcon fontSize="large" />,
    title: "primeLocation",
    description: "primeLocationDesc",
    accentColor: "secondary" as const,
  },
];

export default function HomeTrustStrip() {
  const { t } = useT();

  return (
    <Container maxWidth="xl" component="section" aria-labelledby="trust-title" sx={{ py: { xs: 8, sm: 12 }, px: { xs: 3, sm: 4 }, backgroundColor: "#ffffff" }}>
      <Box textAlign="center" sx={{ mb: { xs: 6, sm: 8 }, maxWidth: 700, mx: "auto" }}>
        <Typography variant="overline" color="primary.main" fontWeight={600} gutterBottom component="div" sx={{ textTransform: "uppercase", letterSpacing: 2 }}>
          {t("whyChooseUs")}
        </Typography>
        <Typography id="trust-title" variant="h2" fontWeight={700} color="text.primary" gutterBottom sx={{ fontSize: { xs: "2rem", sm: "2.5rem" } }}>
          {t("whyGuestsChoose")}
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          {t("maghrebiHospitality")}
        </Typography>
      </Box>

      <Stack direction="row" flexWrap="wrap" spacing={4} justifyContent="center">
        {trustItems.map((item, idx) => (
          <FeatureCard
            key={idx}
            icon={item.icon}
            title={t(item.title)}
            description={t(item.description)}
            accentColor={item.accentColor}
          />
        ))}
      </Stack>
    </Container>
  );
}