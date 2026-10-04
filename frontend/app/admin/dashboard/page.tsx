"use client";
import { useEffect, useState } from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import Alert from "@mui/material/Alert";
import AdminLayout from "../../../components/templates/AdminLayout";
import Loading from "../../../components/atoms/Loading";
import { useAuthGuard } from "../../../hooks/useAuthGuard";
import { apiFetch } from "../../../lib/api";
import type { DashboardData } from "../../../types";
import PeopleIcon from "@mui/icons-material/People";
import HotelIcon from "@mui/icons-material/Hotel";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import KeyIcon from "@mui/icons-material/Key";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import BuildIcon from "@mui/icons-material/Build";

const statCards = [
  { label: "Total Clients", key: "totalClients", icon: PeopleIcon, color: "primary" },
  { label: "Available Rooms", key: "rooms.available", icon: HotelIcon, color: "secondary" },
  { label: "Occupied Rooms", key: "rooms.occupied", icon: KeyIcon, color: "tertiary" },
  { label: "Active Stays", key: "activeStays", icon: DirectionsRunIcon, color: "primary" },
  { label: "Today's Check-ins", key: "todaysCheckIns", icon: LoginIcon, color: "secondary" },
  { label: "Today's Check-outs", key: "todaysCheckOuts", icon: LogoutIcon, color: "tertiary" },
  { label: "Maintenance", key: "rooms.maintenance", icon: BuildIcon, color: "error" },
] as const;

function StatCard({ label, value, icon: Icon, color }: { label: string; value: number; icon: React.ElementType; color: "primary" | "secondary" | "tertiary" | "error" }) {
  const iconColors = {
    primary: { bg: "#fff5f0", icon: "#6f331a" },
    secondary: { bg: "#f0f4ed", icon: "#52634a" },
    tertiary: { bg: "#fff8f0", icon: "#663a00" },
    error: { bg: "#fff0f0", icon: "#ba1a1a" },
  };
  const c = iconColors[color];

  return (
    <Grid item xs={6} sm={3}>
      <Card variant="elevation">
        <CardContent sx={{ p: 3 }}>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 48,
              height: 48,
              borderRadius: 2,
              backgroundColor: c.bg,
              mb: 2,
            }}
          >
            <Icon sx={{ fontSize: 24, color: c.icon }} />
          </Box>
          <Typography variant="body2" color="text.secondary" fontWeight={500}>
            {label}
          </Typography>
          <Typography variant="h3" fontWeight={700} color="text.primary" sx={{ mt: 0.5 }}>
            {value}
          </Typography>
        </CardContent>
      </Card>
    </Grid>
  );
}

export default function DashboardPage() {
  const ready = useAuthGuard();
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!ready) return;
    apiFetch<DashboardData>("/dashboard")
      .then(setData)
      .catch((e: unknown) => setError(e instanceof Error ? e.message : "Failed to load dashboard"));
  }, [ready]);

  if (!ready) return <Loading />;

  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" fontWeight={700} gutterBottom>
          Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Overview of M&apos;Sila Motel operations
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      {!data && !error && <Loading />}

      {data && (
        <>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {statCards.map(({ label, key, icon: Icon, color }) => {
              const value = key.includes(".")
                ? key.split(".").reduce((o: any, k) => o?.[k], data)
                : (data as any)[key];
              return <StatCard key={label} label={label} value={value} icon={Icon} color={color} />;
            })}
          </Grid>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} lg={6}>
              <Card variant="elevation">
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                    <Typography variant="h6" fontWeight={600}>
                      Recent Clients
                    </Typography>
                  </Box>
                  <Box sx={{ overflowX: "auto" }}>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Name</TableCell>
                          <TableCell>Document</TableCell>
                          <TableCell>Phone</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {data.recentClients.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={3} align="center" sx={{ py: 4, color: "text.secondary" }}>
                              No recent clients
                            </TableCell>
                          </TableRow>
                        ) : (
                          data.recentClients.map((c) => (
                            <TableRow key={c._id} hover>
                              <TableCell>
                                <Box display="flex" alignItems="center" gap={2}>
                                  <Box
                                    sx={{
                                      width: 36,
                                      height: 36,
                                      borderRadius: "50%",
                                      backgroundColor: "#fff5f0",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      color: "#6f331a",
                                      fontWeight: 600,
                                      fontSize: "0.875rem",
                                    }}
                                  >
                                    {c.firstName?.[0]}{c.lastName?.[0]}
                                  </Box>
                                  <Box>
                                    <Typography variant="body2" fontWeight={500}>
                                      {c.firstName} {c.lastName}
                                    </Typography>
                                  </Box>
                                </Box>
                              </TableCell>
                              <TableCell>
                                <Typography variant="body2" color="text.secondary">
                                  {c.documentType} {c.documentNumber}
                                </Typography>
                              </TableCell>
                              <TableCell>{c.phone ?? "—"}</TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} lg={6}>
              <Card variant="elevation">
                <CardContent>
                  <Typography variant="h6" fontWeight={600} gutterBottom>
                    Recent Stays
                  </Typography>
                  <Box sx={{ overflowX: "auto" }}>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Client</TableCell>
                          <TableCell>Room</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell>Check-in</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {data.recentStays.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={4} align="center" sx={{ py: 4, color: "text.secondary" }}>
                              No recent stays
                            </TableCell>
                          </TableRow>
                        ) : (
                          data.recentStays.map((s) => {
                            const client = s.clientId as unknown as { firstName?: string; lastName?: string };
                            const room = s.roomId as unknown as { roomNumber?: string };
                            return (
                              <TableRow key={s._id} hover>
                                <TableCell>
                                  {client ? `${client.firstName} ${client.lastName}` : "—"}
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2" fontWeight={500}>
                                    {room?.roomNumber ?? "—"}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Box
                                    component="span"
                                    sx={{
                                      display: "inline-flex",
                                      alignItems: "center",
                                      px: 1.5,
                                      py: 0.5,
                                      borderRadius: "9999px",
                                      fontSize: "0.7rem",
                                      fontWeight: 600,
                                      backgroundColor:
                                        s.status === "ACTIVE"
                                          ? "#d5e9c8"
                                          : s.status === "RESERVED"
                                          ? "#ffdcbd"
                                          : s.status === "COMPLETED"
                                          ? "#ebe8e1"
                                          : "#ffdad6",
                                      color:
                                        s.status === "ACTIVE"
                                          ? "#3a4a33"
                                          : s.status === "RESERVED"
                                          ? "#442600"
                                          : s.status === "COMPLETED"
                                          ? "#53433d"
                                          : "#93000a",
                                    }}
                                  >
                                    {s.status}
                                  </Box>
                                </TableCell>
                                <TableCell>{new Date(s.checkIn).toLocaleDateString()}</TableCell>
                              </TableRow>
                            );
                          })
                        )}
                      </TableBody>
                    </Table>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </>
      )}
    </AdminLayout>
  );
}