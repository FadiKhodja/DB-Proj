"use client";
import { useEffect, useState } from "react";
import { useT } from "@/hooks/useLocale";
import HotelIcon from "@mui/icons-material/Hotel";
import KingBedIcon from "@mui/icons-material/KingBed";
import LocalDiningIcon from "@mui/icons-material/LocalDining";
import Link from "next/link";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Skeleton from "@mui/material/Skeleton";
import { RoomStatusBadge } from "@/components/atoms/StatusBadge";
import { API_URL } from "@/lib/api";
import type { Room } from "@/types";

export default function HomeRoomTypes() {
  const { t, tEnum } = useT();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/rooms?limit=100`)
      .then((r) => r.json())
      .then((j) => setRooms(j.data ?? []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const getRoomIcon = (type: string) => {
    switch (type) {
      case "SUITE":
        return <LocalDiningIcon fontSize="large" />;
      case "DOUBLE":
      case "TRIPLE":
        return <KingBedIcon fontSize="large" />;
      default:
        return <HotelIcon fontSize="large" />;
    }
  };

  const getThemeColors = (type: string) => {
    switch (type) {
      case "SINGLE":
        return { bg: "#fff5f0", border: "#ffdbce", iconBg: "#ffe8dd", iconColor: "#6f331a" };
      case "DOUBLE":
        return { bg: "#f0f5ec", border: "#d5e9c8", iconBg: "#e3f0d8", iconColor: "#52634a" };
      case "TRIPLE":
        return { bg: "#fff8f0", border: "#ffdcbd", iconBg: "#fff0e0", iconColor: "#663a00" };
      default:
        return { bg: "#fff5f0", border: "#ffdbce", iconBg: "#ffe8dd", iconColor: "#6f331a" };
    }
  };

  return (
    <Container
      id="room-types"
      maxWidth="xl"
      component="section"
      aria-labelledby="room-types-title"
      sx={{ py: { xs: 8, sm: 12 }, px: { xs: 3, sm: 4 }, backgroundColor: "#fcf9f2" }}
    >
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

      {loading ? (
        <Grid container spacing={4}>
          {[1, 2, 3, 4].map((i) => (
            <Grid item key={i} xs={12} sm={6} lg={3}>
              <Skeleton variant="rounded" height={280} />
            </Grid>
          ))}
        </Grid>
      ) : rooms.length === 0 ? (
        <Box textAlign="center" py={6}>
          <Typography variant="h6" color="text.secondary">
            {t("noRoomsAvailable")}
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={4} sx={{ maxWidth: "100%" }}>
          {rooms.map((room) => {
            const colors = getThemeColors(room.type);
            return (
              <Grid item key={room._id} xs={12} sm={6} lg={3}>
                <Card
                  variant="outlined"
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    border: `1px solid ${colors.border}`,
                    backgroundColor: colors.bg,
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    "&:hover": { transform: "translateY(-4px)", boxShadow: 4 },
                  }}
                >
                  <CardContent sx={{ pb: 2, pt: 3, px: 3, flex: 1, display: "flex", flexDirection: "column" }}>
                    <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                      <Box
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 52,
                          height: 52,
                          borderRadius: 2,
                          backgroundColor: colors.iconBg,
                          color: colors.iconColor,
                        }}
                      >
                        {getRoomIcon(room.type)}
                      </Box>
                      <RoomStatusBadge status={room.status} />
                    </Box>

                    <Typography variant="h6" fontWeight={700} color="text.primary" gutterBottom>
                      {t("roomNumber", { roomNumber: room.roomNumber })} {room.name ? `— ${room.name}` : ""}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" paragraph sx={{ flex: 1 }}>
                      {room.description || t("typeCapacityFloor", { type: tEnum.roomType(room.type), capacity: room.capacity, floor: room.floor ?? t("notProvided") })}
                    </Typography>

                    <Stack spacing={1} sx={{ mt: 1, mb: 2 }}>
                      <Box display="flex" justifyContent="space-between">
                        <Typography variant="caption" color="text.secondary">{t("typeLabel")}:</Typography>
                        <Typography variant="caption" fontWeight={600}>{tEnum.roomType(room.type)}</Typography>
                      </Box>
                      <Box display="flex" justifyContent="space-between">
                        <Typography variant="caption" color="text.secondary">{t("capacity")}:</Typography>
                        <Typography variant="caption" fontWeight={600}>{t("guestSingular", { count: room.capacity })}</Typography>
                      </Box>
                      {room.floor !== undefined && (
                        <Box display="flex" justifyContent="space-between">
                          <Typography variant="caption" color="text.secondary">{t("floorLabel")}:</Typography>
                          <Typography variant="caption" fontWeight={600}>{room.floor}</Typography>
                        </Box>
                      )}
                    </Stack>
                  </CardContent>

                  <Box sx={{ p: 3, pt: 0, borderTop: `1px solid ${colors.border}`, backgroundColor: "rgba(255,255,255,0.5)" }}>
                    <Button
                      variant="outlined"
                      size="small"
                      fullWidth
                      component={Link}
                      href={`/register?roomType=${room.type}`}
                      disabled={room.status !== "AVAILABLE"}
                      startIcon={<HotelIcon />}
                      sx={{
                        mt: 2,
                        borderColor: colors.iconColor,
                        color: colors.iconColor,
                        "&:hover": { backgroundColor: colors.iconBg },
                      }}
                    >
                      {room.status === "AVAILABLE" ? t("bookNow") : tEnum.roomStatus(room.status)}
                    </Button>
                  </Box>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}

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