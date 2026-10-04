"use client";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import Link from "next/link";
import HotelIcon from "@mui/icons-material/Hotel";
import KingBedIcon from "@mui/icons-material/KingBed";
import WcIcon from "@mui/icons-material/Wc";
import WifiIcon from "@mui/icons-material/Wifi";
import AirIcon from "@mui/icons-material/Air";
import LocalDiningIcon from "@mui/icons-material/LocalDining";

interface RoomTypeShowcase {
  type: string;
  name: string;
  capacity: number;
  icon: React.ReactNode;
  description: string;
  features: string[];
  color: "primary" | "secondary" | "tertiary";
}

const roomTypes: RoomTypeShowcase[] = [
  {
    type: "SINGLE",
    name: "Single Room",
    capacity: 1,
    icon: <HotelIcon fontSize="large" />,
    description: "Cozy room for solo travelers with all essential amenities.",
    features: ["1 Single Bed", "Private Bathroom", "Air Conditioning", "Free WiFi", "Daily Cleaning"],
    color: "primary",
  },
  {
    type: "DOUBLE",
    name: "Double Room",
    capacity: 2,
    icon: <KingBedIcon fontSize="large" />,
    description: "Comfortable room for couples or business travelers.",
    features: ["1 Double Bed", "Private Bathroom", "Air Conditioning", "Free WiFi", "Work Desk", "Daily Cleaning"],
    color: "secondary",
  },
  {
    type: "TRIPLE",
    name: "Triple Room",
    capacity: 3,
    icon: <KingBedIcon fontSize="large" />,
    description: "Spacious room for small families or groups.",
    features: ["1 Double + 1 Single Bed", "Private Bathroom", "Air Conditioning", "Free WiFi", "Seating Area", "Daily Cleaning"],
    color: "tertiary",
  },
  {
    type: "SUITE",
    name: "Suite",
    capacity: 4,
    icon: <LocalDiningIcon fontSize="large" />,
    description: "Premium suite with separate living area for extended stays.",
    features: ["1 King Bed + Sofa Bed", "Private Bathroom", "Air Conditioning", "Free WiFi", "Living Area", "Mini Fridge", "Daily Cleaning", "Premium Toiletries"],
    color: "primary",
  },
];

const colorStyles: Record<RoomTypeShowcase["color"], { bg: string; border: string; iconBg: string; iconColor: string }> = {
  primary: { bg: "#fff5f0", border: "#ffdbce", iconBg: "#ffe8dd", iconColor: "#6f331a" },
  secondary: { bg: "#f0f5ec", border: "#d5e9c8", iconBg: "#e3f0d8", iconColor: "#52634a" },
  tertiary: { bg: "#fff8f0", border: "#ffdcbd", iconBg: "#fff0e0", iconColor: "#663a00" },
};

export default function HomeRoomTypes() {
  return (
    <Container maxWidth="xl" component="section" aria-labelledby="room-types-title" sx={{ py: { xs: 8, sm: 12 }, px: { xs: 3, sm: 4 }, backgroundColor: "#fcf9f2" }}>
      <Box textAlign="center" sx={{ mb: { xs: 6, sm: 8 }, maxWidth: 700, mx: "auto" }}>
        <Typography variant="overline" color="primary.main" fontWeight={600} gutterBottom component="div" sx={{ textTransform: "uppercase", letterSpacing: 2 }}>
          غرفنا
        </Typography>
        <Typography id="room-types-title" variant="h2" fontWeight={700} color="text.primary" gutterBottom sx={{ fontSize: { xs: "2rem", sm: "2.5rem" } }}>
          Rooms Designed for Comfort
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Four room categories to suit every guest — from solo travelers to families. All rooms include private bathroom, A/C, and WiFi.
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
                      Capacity
                    </Typography>
                    <Typography variant="h6" fontWeight={700} color="text.primary" component="div">
                      {room.capacity} Guest{room.capacity > 1 ? "s" : ""}
                    </Typography>
                  </Box>
                  <Button
                    variant="outlined"
                    size="small"
                    component={Link}
                    href="/register"
                    startIcon={<HotelIcon />}
                    sx={{
                      borderColor: colorStyles[room.color].iconColor,
                      color: colorStyles[room.color].iconColor,
                      "&:hover": { backgroundColor: colorStyles[room.color].iconBg },
                    }}
                  >
                    Book Now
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
          View All Available Rooms
        </Button>
      </Box>
    </Container>
  );
}