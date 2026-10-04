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
import { apiFetch, ApiError } from "../../../lib/api";
import type { DashboardData } from "../../../types";

function StatCard({ label, value }: { label: string; value: number | string }) {
  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="body2" color="text.secondary">{label}</Typography>
        <Typography variant="h5" fontWeight={700}>{value}</Typography>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  const ready = useAuthGuard();
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!ready) return;
    apiFetch<DashboardData>("/dashboard").then(setData).catch((e: unknown) => setError(e instanceof Error ? e.message : "Failed to load dashboard"));
  }, [ready]);

  if (!ready) return <Loading />;
  return (
    <AdminLayout>
      <Typography variant="h5" fontWeight={700} gutterBottom>Dashboard</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {!data && !error && <Loading />}
      {data && (
        <>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={6} sm={3}><StatCard label="Total Clients" value={data.totalClients} /></Grid>
            <Grid item xs={6} sm={3}><StatCard label="Available Rooms" value={data.rooms.available} /></Grid>
            <Grid item xs={6} sm={3}><StatCard label="Occupied Rooms" value={data.rooms.occupied} /></Grid>
            <Grid item xs={6} sm={3}><StatCard label="Active Stays" value={data.activeStays} /></Grid>
            <Grid item xs={6} sm={3}><StatCard label="Today's Check-ins" value={data.todaysCheckIns} /></Grid>
            <Grid item xs={6} sm={3}><StatCard label="Today's Check-outs" value={data.todaysCheckOuts} /></Grid>
            <Grid item xs={6} sm={3}><StatCard label="Maintenance" value={data.rooms.maintenance} /></Grid>
          </Grid>

          <Card variant="outlined" sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="subtitle2" fontWeight={600} gutterBottom>Recent Clients</Typography>
              <Box sx={{ overflowX: "auto" }}>
                <Table size="small">
                  <TableHead><TableRow><TableCell>Name</TableCell><TableCell>Document</TableCell><TableCell>Phone</TableCell></TableRow></TableHead>
                  <TableBody>
                    {data.recentClients.map((c) => (
                      <TableRow key={c._id}><TableCell>{c.firstName} {c.lastName}</TableCell><TableCell>{c.documentType} {c.documentNumber}</TableCell><TableCell>{c.phone ?? "—"}</TableCell></TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>
            </CardContent>
          </Card>

          <Card variant="outlined">
            <CardContent>
              <Typography variant="subtitle2" fontWeight={600} gutterBottom>Recent Stays</Typography>
              <Box sx={{ overflowX: "auto" }}>
                <Table size="small">
                  <TableHead><TableRow><TableCell>Client</TableCell><TableCell>Room</TableCell><TableCell>Status</TableCell><TableCell>Check-in</TableCell></TableRow></TableHead>
                  <TableBody>
                    {data.recentStays.map((s) => {
                      const client = s.clientId as unknown as { firstName?: string; lastName?: string };
                      const room = s.roomId as unknown as { roomNumber?: string };
                      return (
                        <TableRow key={s._id}>
                          <TableCell>{client?.firstName} {client?.lastName}</TableCell>
                          <TableCell>{room?.roomNumber ?? String(s.roomId).slice(-4)}</TableCell>
                          <TableCell>{s.status}</TableCell>
                          <TableCell>{new Date(s.checkIn).toLocaleDateString()}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </Box>
            </CardContent>
          </Card>
        </>
      )}
    </AdminLayout>
  );
}
