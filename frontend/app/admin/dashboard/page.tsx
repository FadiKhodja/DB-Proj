"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Alert from "@mui/material/Alert";
import { StayStatusBadge } from "@/components/atoms/StatusBadge";
import { useT } from "@/hooks/useLocale";
import type { DashboardData } from "@/types";
import { apiFetch } from "@/lib/api";

function StatCard({ value, label, icon }: { value: string | number; label: string; icon?: React.ReactNode }) {
  return (
    <Box textAlign="center" sx={{ py: 2 }}>
      {icon && (
        <Box sx={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 48, height: 48, borderRadius: 2, backgroundColor: "#fff5f0", color: "#6f331a", mx: "auto", mb: 2 }}>
          {icon}
        </Box>
      )}
      <Typography variant="h3" fontWeight={700} color="text.primary" component="span">
        {value}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ display: "block", mt: 1, fontWeight: 500 }}>
        {label}
      </Typography>
    </Box>
  );
}

export default function DashboardPage() {
  const { t, tEnum, formatDate } = useT();
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<DashboardData>("/dashboard")
      .then(setData)
      .catch(() => setError(t("loadFailed")))
      .finally(() => setLoading(false));
  }, [t]);

  if (loading) return <Container maxWidth="xl" sx={{ py: 6 }}><Box display="flex" justifyContent="center" py={6}>{t("loading")}</Box></Container>;
  if (error) return <Container maxWidth="xl" sx={{ py: 6 }}><Alert severity="error">{error}</Alert></Container>;
  if (!data) return null;

  const stats = [
    { label: t("totalClients"), value: data.totalClients, icon: <span>👥</span>, href: "/admin/clients" },
    { label: t("availableRooms"), value: data.rooms.available, icon: <span>🟢</span>, href: "/admin/rooms?status=AVAILABLE" },
    { label: t("occupiedRooms"), value: data.rooms.occupied, icon: <span>🔴</span>, href: "/admin/rooms?status=OCCUPIED" },
    { label: t("activeStays"), value: data.activeStays, icon: <span>🏨</span>, href: "/admin/stays?status=ACTIVE" },
    { label: t("todaysCheckIns"), value: data.todaysCheckIns, icon: <span>📥</span>, href: "/admin/stays?status=RESERVED" },
    { label: t("todaysCheckOuts"), value: data.todaysCheckOuts, icon: <span>📤</span>, href: "/admin/stays?status=ACTIVE" },
    { label: t("maintenanceRooms"), value: data.rooms.maintenance, icon: <span>🔧</span>, href: "/admin/rooms?status=MAINTENANCE" },
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" gutterBottom>
          {t("dashboard")}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {t("dashboardSubtitle")}
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, i) => (
          <Grid item key={i} xs={6} sm={3}>
            <Card
              variant="outlined"
              component={Link}
              href={stat.href}
              sx={{
                display: "block",
                textDecoration: "none",
                transition: "all 0.2s ease",
                "&:hover": {
                  borderColor: "#6f331a",
                  boxShadow: "0 4px 12px rgba(111,51,26,0.12)",
                },
              }}
            >
              <CardContent>
                <StatCard {...stat} />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={6}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="h6" fontWeight={600} color="text.primary" gutterBottom>
                {t("recentClients")}
              </Typography>
              {data.recentClients.length === 0 ? (
                <Typography variant="body2" color="text.secondary" sx={{ py: 3, display: "block", textAlign: "center" }}>
                  {t("noRecentClients")}
                </Typography>
              ) : (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>{t("name")}</TableCell>
                        <TableCell>{t("document")}</TableCell>
                        <TableCell>{t("phone")}</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {data.recentClients.map((c) => (
                        <TableRow key={c._id} hover>
                          <TableCell>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <Typography variant="body2" fontWeight={600} color="text.primary">
                                {c.firstName} {c.lastName}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <span>{tEnum.documentType(c.documentType)}</span>
                              <Typography variant="body2" color="text.secondary" component="span">
                                <bdi dir="ltr" className="font-mono">{c.documentNumber}</bdi>
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>{c.phone ? <bdi dir="ltr" className="font-mono">{c.phone}</bdi> : t("notProvided")}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={6}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="h6" fontWeight={600} color="text.primary" gutterBottom>
                {t("recentStays")}
              </Typography>
              {data.recentStays.length === 0 ? (
                <Typography variant="body2" color="text.secondary" sx={{ py: 3, display: "block", textAlign: "center" }}>
                  {t("noRecentStays")}
                </Typography>
              ) : (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>{t("guestLabel")}</TableCell>
                        <TableCell>{t("room")}</TableCell>
                        <TableCell>{t("status")}</TableCell>
                        <TableCell>{t("checkInLabel")}</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {data.recentStays.map((s) => (
                        <TableRow key={s._id} hover>
                          <TableCell>
                            <Typography variant="body2" fontWeight={600} color="text.primary">
                              {typeof s.clientId === "object" ? `${s.clientId.firstName} ${s.clientId.lastName}` : t("unknown")}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" color="text.primary">
                              {typeof s.roomId === "object" ? `Room ${s.roomId.roomNumber}` : t("unknown")}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <StayStatusBadge status={s.status} />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" color="text.primary">
                              {formatDate(s.checkIn)}
                            </Typography>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}