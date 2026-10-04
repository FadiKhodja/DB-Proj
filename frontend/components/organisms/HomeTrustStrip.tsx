"use client";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import FeatureCard from "../molecules/FeatureCard";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import ShieldIcon from "@mui/icons-material/Shield";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import GroupIcon from "@mui/icons-material/Group";
import LocalLaundryServiceIcon from "@mui/icons-material/LocalLaundryService";
import WifiIcon from "@mui/icons-material/Wifi";
import HotelIcon from "@mui/icons-material/Hotel";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";

const trustItems = [
  {
    icon: <VerifiedUserIcon fontSize="large" />,
    title: "Verified Guest Identity",
    description: "National ID, passport, or driving license verified on every stay. Secure document storage via Cloudinary.",
    accentColor: "primary" as const,
  },
  {
    icon: <ShieldIcon fontSize="large" />,
    title: "Returning Guest Priority",
    description: "Document number lookup instantly finds existing guests — no duplicate records, full history preserved.",
    accentColor: "secondary" as const,
  },
  {
    icon: <AccessTimeIcon fontSize="large" />,
    title: "24/7 Reception",
    description: "Round-the-clock check-in and support. Your guests never wait, day or night.",
    accentColor: "tertiary" as const,
  },
  {
    icon: <GroupIcon fontSize="large" />,
    title: "Family-Friendly Rooms",
    description: "Single, double, triple, and suite options. Capacity up to 4 guests with extra amenities.",
    accentColor: "primary" as const,
  },
  {
    icon: <WifiIcon fontSize="large" />,
    title: "Free High-Speed WiFi",
    description: "Complimentary internet in every room and common areas. Essential for business and leisure.",
    accentColor: "secondary" as const,
  },
  {
    icon: <LocalLaundryServiceIcon fontSize="large" />,
    title: "Daily Housekeeping",
    description: "Fresh linens, towels, and cleaning every day. Premium toiletries in all rooms.",
    accentColor: "tertiary" as const,
  },
  {
    icon: <HotelIcon fontSize="large" />,
    title: "Air Conditioning",
    description: "Individual climate control in every room. Comfortable stays year-round in M&apos;Sila.",
    accentColor: "primary" as const,
  },
  {
    icon: <DirectionsCarIcon fontSize="large" />,
    title: "Prime Location",
    description: "Hay El Arouk, Rue Colonel El Houssas. Easy access to city center and main roads.",
    accentColor: "secondary" as const,
  },
];

export default function HomeTrustStrip() {
  return (
    <Container maxWidth="xl" component="section" aria-labelledby="trust-title" sx={{ py: { xs: 8, sm: 12 }, px: { xs: 3, sm: 4 }, backgroundColor: "#ffffff" }}>
      <Box textAlign="center" sx={{ mb: { xs: 6, sm: 8 }, maxWidth: 700, mx: "auto" }}>
        <Typography variant="overline" color="primary.main" fontWeight={600} gutterBottom component="div" sx={{ textTransform: "uppercase", letterSpacing: 2 }}>
          لماذا نحن
        </Typography>
        <Typography id="trust-title" variant="h2" fontWeight={700} color="text.primary" gutterBottom sx={{ fontSize: { xs: "2rem", sm: "2.5rem" } }}>
          Why Guests Choose مرقد بني حماد
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Built on Maghrebi hospitality traditions with modern management precision.
        </Typography>
      </Box>

      <Stack direction="row" flexWrap="wrap" spacing={4} justifyContent="center">
        {trustItems.map((item, idx) => (
          <FeatureCard key={idx} {...item} />
        ))}
      </Stack>
    </Container>
  );
}