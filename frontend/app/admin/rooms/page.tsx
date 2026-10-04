"use client";
import { useEffect, useState, useCallback } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import AdminLayout from "../../../components/templates/AdminLayout";
import Loading from "../../../components/atoms/Loading";
import EmptyState from "../../../components/atoms/EmptyState";
import { RoomStatusBadge } from "../../../components/atoms/StatusBadge";
import ConfirmDialog from "../../../components/molecules/ConfirmDialog";
import { useAuthGuard } from "../../../hooks/useAuthGuard";
import { apiFetch } from "../../../lib/api";
import type { Room, Paginated, Stay, Client } from "../../../types";

const roomTypes = ["SINGLE", "DOUBLE", "TRIPLE", "SUITE", "OTHER"] as const;
const roomStatuses = ["AVAILABLE", "OCCUPIED", "MAINTENANCE"] as const;

export default function RoomsPage() {
  const ready = useAuthGuard();
  const [filterStatus, setFilterStatus] = useState("");
  const [data, setData] = useState<Paginated<Room> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Room | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Room | null>(null);
  const [form, setForm] = useState({ roomNumber: "", type: "DOUBLE", capacity: 2, floor: 1, status: "AVAILABLE", description: "" });
  const [saving, setSaving] = useState(false);
  const [occupants, setOccupants] = useState<Record<string, { clientName: string; stayId: string }>>({});

  const load = useCallback(async () => {
    try {
      const res = await apiFetch<Paginated<Room>>("/rooms", { params: { status: filterStatus || undefined, limit: 100 } });
      setData(res);
      // Fetch active stays to show occupants
      const staysRes = await apiFetch<Paginated<Stay>>("/stays", { params: { status: "ACTIVE", limit: 200 } });
      const occ: Record<string, { clientName: string; stayId: string }> = {};
      staysRes.data.forEach((s) => {
        const roomId = typeof s.roomId === "string" ? s.roomId : s.roomId._id;
        const client = typeof s.clientId === "string" ? null : s.clientId;
        if (client?.firstName || client?.lastName) {
          occ[roomId] = { clientName: `${client.firstName} ${client.lastName}`, stayId: s._id };
        }
      });
      setOccupants(occ);
    } catch (e: unknown) { setError(e instanceof Error ? e.message : "Failed to load rooms"); }
  }, [filterStatus]);

  useEffect(() => { if (ready) load(); }, [ready, load]);

  function openCreate() { setEditing(null); setForm({ roomNumber: "", type: "DOUBLE", capacity: 2, floor: 1, status: "AVAILABLE", description: "" }); setOpen(true); }
  function openEdit(r: Room) { setEditing(r); setForm({ roomNumber: r.roomNumber, type: r.type, capacity: r.capacity, floor: r.floor ?? 1, status: r.status, description: r.description ?? "" }); setOpen(true); }

  async function onSave() {
    setSaving(true); setError(null);
    try {
      if (editing) await apiFetch(`/rooms/${editing._id}`, { method: "PATCH", body: JSON.stringify(form) });
      else await apiFetch("/rooms", { method: "POST", body: JSON.stringify(form) });
      setOpen(false); await load();
    } catch (e: unknown) { setError(e instanceof Error ? e.message : "Save failed"); }
    finally { setSaving(false); }
  }

  async function onDelete() {
    if (!deleteTarget) return;
    try { await apiFetch(`/rooms/${deleteTarget._id}`, { method: "DELETE" }); setDeleteTarget(null); await load(); }
    catch (e: unknown) { setError(e instanceof Error ? e.message : "Delete failed"); }
  }

  if (!ready) return <Loading />;

  return (
    <AdminLayout>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2} flexWrap="wrap" gap={2}>
        <Typography variant="h5" fontWeight={700}>Rooms</Typography>
        <Button variant="contained" onClick={openCreate}>Add Room</Button>
      </Box>

      <Stack direction="row" spacing={2} mb={2} flexWrap="wrap">
        <TextField select label="Filter by status" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} size="small" sx={{ minWidth: 180 }}>
          <MenuItem value="">All</MenuItem>
          {roomStatuses.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
        </TextField>
      </Stack>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {!data && !error && <Loading />}
      {data && data.data.length === 0 && <EmptyState message="No rooms found." />}
      {data && data.data.length > 0 && (
        <Grid container spacing={2}>
          {data.data.map((r) => {
            const occ = occupants[r._id];
            return (
              <Grid item xs={12} sm={6} md={4} key={r._id}>
                <Card variant="outlined" sx={{ height: "100%" }}>
                  <CardContent>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                      <Typography variant="subtitle1" fontWeight={700}>Room {r.roomNumber}</Typography>
                      <RoomStatusBadge status={r.status} />
                    </Box>
                    <Typography variant="body2" color="text.secondary">{r.type} · Capacity {r.capacity} · Floor {r.floor ?? "—"}</Typography>
                    {occ && (
                      <Typography variant="body2" color="primary" mt={1} fontWeight={600}>
                        Occupied by: {occ.clientName}
                      </Typography>
                    )}
                    {r.description && <Typography variant="body2" color="text.secondary" mt={1}>{r.description}</Typography>}
                    <Box display="flex" gap={1} mt={2}>
                      <Button size="small" onClick={() => openEdit(r)}>Edit</Button>
                      <Button size="small" color="error" onClick={() => setDeleteTarget(r)}>Delete</Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editing ? "Edit Room" : "Add Room"}</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2, minWidth: 320 }}>
          <TextField label="Room number" value={form.roomNumber} onChange={(e) => setForm({ ...form, roomNumber: e.target.value })} required />
          <Stack direction="row" spacing={2}>
            <TextField select label="Type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} fullWidth>
              {roomTypes.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
            </TextField>
            <TextField label="Capacity" type="number" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: parseInt(e.target.value, 10) || 1 })} fullWidth />
          </Stack>
          <Stack direction="row" spacing={2}>
            <TextField label="Floor" type="number" value={form.floor} onChange={(e) => setForm({ ...form, floor: parseInt(e.target.value, 10) || 0 })} fullWidth />
            <TextField select label="Status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} fullWidth>
              {roomStatuses.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
            </TextField>
          </Stack>
          <TextField label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} multiline minRows={2} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={onSave} disabled={saving}>{saving ? "Saving…" : "Save"}</Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog open={!!deleteTarget} title="Delete room?" message={`Delete room ${deleteTarget?.roomNumber}? Rooms with stay history cannot be deleted.`} confirmLabel="Delete" onConfirm={onDelete} onCancel={() => setDeleteTarget(null)} />
    </AdminLayout>
  );
}
