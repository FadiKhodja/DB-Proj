"use client";
import { useT } from "@/hooks/useLocale";
import HotelIcon from "@mui/icons-material/Hotel";
import KingBedIcon from "@mui/icons-material/KingBed";
import WcIcon from "@mui/icons-material/Wc";
import WifiIcon from "@mui/icons-material/Wifi";
import AirIcon from "@mui/icons-material/Air";
import LocalDiningIcon from "@mui/icons-material/LocalDining";
import Link from "next/link";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";

interface RoomTypeShowcase {
  type: string;
  name: string;
  capacity: number;
  icon: React.ReactNode;
  description: string;
  features: string[];
  color: "primary" | "secondary" | "tertiary";
}

export default function HomeRoomTypes() {
  const { t } = useT();

  const roomTypes: RoomTypeShowcase[] = [
    {
      type: "SINGLE",
      name: t("singleRoom"),
      capacity: 1,
      icon: <HotelIcon fontSize="large" />,
      description: t("singleRoomDesc"),
      features: [
        t("features.singleBed"),
        t("features.privateBathroom"),
        t("features.airConditioning"),
        t("features.freeWifi"),
        t("features.dailyCleaning"),
      ],
      color: "primary",
    },
    {
      type: "DOUBLE",
      name: t("doubleRoom"),
      capacity: 2,
      icon: <KingBedIcon fontSize="large" />,
      description: t("doubleRoomDesc"),
      features: [
        t("features.doubleBed"),
        t("features.privateBathroom"),
        t("features.airConditioning"),
        t("features.freeWifi"),
        t("features.workDesk"),
        t("features.dailyCleaning"),
      ],
      color: "secondary",
    },
    {
      type: "TRIPLE",
      name: t("tripleRoom"),
      capacity: 3,
      icon: <KingBedIcon fontSize="large" />,
      description: t("tripleRoomDesc"),
      features: [
        t("features.doublePlusSingleBed"),
        t("features.privateBathroom"),
        t("features.airConditioning"),
        t("features.freeWifi"),
        t("features.seatingArea"),
        t("features.dailyCleaning"),
      ],
      color: "tertiary",
    },
    {
      type: "SUITE",
      name: t("suite"),
      capacity: 4,
      icon: <LocalDiningIcon fontSize="large" />,
      description: t("suiteDesc"),
      features: [
        t("features.kingBedSofaBed"),
        t("features.privateBathroom"),
        t("features.airConditioning"),
        t("features.freeWifi"),
        t("features.livingArea"),
        t("features.miniFridge"),
        t("features.dailyCleaning"),
        t("features.premiumToiletries"),
      ],
      color: "primary",
    },
  ];

  const colorStyles: Record<RoomTypeShowcase["color"], { bg: string; border: string; iconBg: string; iconColor: string }> = {
    primary: { bg: "#fff5f0", border: "#ffdbce", iconBg: "#ffe8dd", iconColor: "#6f331a" },
    secondary: { bg: "#f0f5ec", border: "#d5e9c8", iconBg: "#e3f0d8", iconColor: "#52634a" },
    tertiary: { bg: "#fff8f0", border: "#ffdcbd", iconBg: "#fff0e0", iconColor: "#663a00" },
  };

  return (
    <Container maxWidth="xl" component="section" aria-labelledby="room-types-title" sx={{ py: { xs: 8, sm: 12 }, px: { xs: 3, sm: 4 }, backgroundColor: "#fcf9f2" }}>
      <Box textAlign="center" sx={{ mb: { xs: 6, sm: 8 }, maxWidth: 700, mx: "auto" }}>
        <Typography variant="overline" color="primary.main" fontWeight={600} gutterBottom component="div" sx={{ textTransform: "uppercase", letterSpacing: 2 }}>
          {t("ourRooms")}
        </Typography>
        <Typography id="room-types-title" variant="h2" fontWeight={700} color="text.primary" gutterBottom sx={{ fontSize: { xs: "2rem", sm: "2.5rem" } }}>
          {t("roomsDesignedForComfort")}
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          {t("fourRoomCategories")}
        </Typography>
      </Box>

      <Grid container spacing={4} sx={{ maxWidth: "100%" }}>
        {roomTypes.map((room, idx) => (
          <Grid item key={room.type} xs={12} sm={6} lg={3}>
            <Card
              variant="outlined"
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                border: `1px solid ${colorStyles[room.color].border}`,
                backgroundColor: colorStyles[room.color].bg,
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
                "&:hover": { transform: "translateY(-4px)", boxShadow: 4 },
              }}
            >
              <CardContent sx={{ pb: 2, pt: 3, px: 3, flex: 1, display: "flex", flexDirection: "column" }}>
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 56,
                    height: 56,
                    borderRadius: 2,
                    mb: 3,
                    backgroundColor: colorStyles[room.color].iconBg,
                    color: colorStyles[room.color].iconColor,
                  }}
                >
                  {room.icon}
                </Box>
                <Typography variant="h6" fontWeight={700} color="text.primary" gutterBottom>
                  {room.name}
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph sx={{ flex: 1 }}>
                  {room.description}
                </Typography>
                <Stack spacing={1} sx={{ mt: 2, mb: 2 }}>
                  {room.features.map((feature, i) => (
                    <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Box
                        sx={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          backgroundColor: colorStyles[room.color].iconColor,
                          flexShrink: 0,
                        }}
                      />
                      <Typography variant="body2" color="text.primary">
                        {feature}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </CardContent>
              <Box sx={{ p: 3, pt: 0, borderTop: `1px solid ${colorStyles[room.color].border}`, backgroundColor: "rgba(255,255,255,0.5)" }}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="caption" color="text.secondary" gutterBottom component="div">
                      {t("capacity")}
                    </Typography>
                    <Typography variant="h6" fontWeight={700} color="text.primary" component="div">
                      {t("guestSingular", { count: room.capacity })}
                    </Typography>
                  </Box>
                  <Button
                    variant="outlined"
                    size="small"
                    component={Link}
                    href={`/register?roomType=${room.type}`}
                    startIcon={<HotelIcon />}
                    sx={{
                      borderColor: colorStyles[room.color].iconColor,
                      color: colorStyles[room.color].iconColor,
                      "&:hover": { backgroundColor: colorStyles[room.color].iconBg },
                    }}
                  >
                    {t("bookNow")}
                  </Button>
                </Stack>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box textAlign="center" sx={{ mt: 8 }}>
        <Button
          variant="contained"
          size="large"
          component={Link}
          href="/register"
          startIcon={<HotelIcon />}
          sx={{
            px: 4,
            py: 1.5,
            borderRadius: 2,
            fontSize: "1rem",
            fontWeight: 600,
          }}
        >
          {t("viewAllRooms")}
        </Button>
      </Box>
    </Container>
  );
}