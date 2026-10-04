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
import Chip from "@mui/material/Chip";
import ConfirmDialog from "../../../components/molecules/ConfirmDialog";
import AdminLayout from "../../../components/templates/AdminLayout";
import Loading from "../../../components/atoms/Loading";
import { useAuthGuard } from "../../../hooks/useAuthGuard";
import { apiFetch } from "../../../lib/api";
import type { Room, Paginated, Stay, Client } from "../../../types";
import HotelIcon from "@mui/icons-material/Hotel";
import AddIcon from "@mui/icons-material/Add";
import BuildIcon from "@mui/icons-material/Build";
import PersonIcon from "@mui/icons-material/Person";

const roomTypes = ["SINGLE", "DOUBLE", "TRIPLE", "SUITE", "OTHER"] as const;
const roomStatuses = ["AVAILABLE", "OCCUPIED", "MAINTENANCE"] as const;

const statusStyles = {
  AVAILABLE: { bg: "#d5e9c8", color: "#3a4a33", icon: HotelIcon },
  OCCUPIED: { bg: "#ffdcbd", color: "#442600", icon: PersonIcon },
  MAINTENANCE: { bg: "#ffdad6", color: "#93000a", icon: BuildIcon },
} as const;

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
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load rooms");
    }
  }, [filterStatus]);

  useEffect(() => {
    if (ready) load();
  }, [ready, load]);

  function openCreate() {
    setEditing(null);
    setForm({ roomNumber: "", type: "DOUBLE", capacity: 2, floor: 1, status: "AVAILABLE", description: "" });
    setOpen(true);
  }
  function openEdit(r: Room) {
    setEditing(r);
    setForm({
      roomNumber: r.roomNumber,
      type: r.type,
      capacity: r.capacity,
      floor: r.floor ?? 1,
      status: r.status,
      description: r.description ?? "",
    });
    setOpen(true);
  }

  async function onSave() {
    setSaving(true);
    setError(null);
    try {
      if (editing) await apiFetch(`/rooms/${editing._id}`, { method: "PATCH", body: JSON.stringify(form) });
      else await apiFetch("/rooms", { method: "POST", body: JSON.stringify(form) });
      setOpen(false);
      await load();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function onDelete() {
    if (!deleteTarget) return;
    try {
      await apiFetch(`/rooms/${deleteTarget._id}`, { method: "DELETE" });
      setDeleteTarget(null);
      await load();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Delete failed");
    }
  }

  if (!ready) return <Loading />;

  return (
    <AdminLayout>
      <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={4} flexWrap="wrap" gap={2}>
        <Box>
          <Box display="flex" alignItems="center" gap={2} mb={1}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 48,
                height: 48,
                borderRadius: 2,
                background: "linear-gradient(135deg, #6f331a 0%, #8c4a2f 100%)",
              }}
            >
              <HotelIcon sx={{ fontSize: 24, color: "#fff" }} />
            </Box>
            <Typography variant="h3" fontWeight={700}>
              Rooms
            </Typography>
          </Box>
          <Typography variant="body1" color="text.secondary">
            Manage room inventory and availability
          </Typography>
        </Box>
        <Button variant="contained" onClick={openCreate} startIcon={<AddIcon />}>
          Add Room
        </Button>
      </Box>

      <Card variant="elevation" sx={{ mb: 3 }}>
        <CardContent>
          <TextField
            select
            label="Filter by status"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            size="small"
            sx={{ minWidth: 180 }}
          >
            <MenuItem value="">All</MenuItem>
            {roomStatuses.map((s) => (
              <MenuItem key={s} value={s}>
                {s}
              </MenuItem>
            ))}
          </TextField>
        </CardContent>
      </Card>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      {!data && !error && <Loading />}
      {data && data.data.length === 0 && (
        <Card variant="elevation">
          <CardContent sx={{ py: 6, textAlign: "center" }}>
            <HotelIcon sx={{ fontSize: 48, color: "#dcdad3", mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No rooms found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {filterStatus ? "Try adjusting your filter" : "No rooms configured yet"}
            </Typography>
          </CardContent>
        </Card>
      )}
      {data && data.data.length > 0 && (
        <Grid container spacing={3}>
          {data.data.map((r) => {
            const occ = occupants[r._id];
            const statusStyle = statusStyles[r.status];
            const Icon = statusStyle.icon;

            return (
              <Grid item xs={12} sm={6} lg={4} key={r._id}>
                <Card variant="elevation">
                  <CardContent>
                    <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                      <Box display="flex" alignItems="center" gap={2}>
                        <Box
                          sx={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: 44,
                            height: 44,
                            borderRadius: 2,
                            background: "linear-gradient(135deg, #6f331a 0%, #8c4a2f 100%)",
                          }}
                        >
                          <HotelIcon sx={{ fontSize: 20, color: "#fff" }} />
                        </Box>
                        <Box>
                          <Typography variant="h6" fontWeight={700}>
                            Room {r.roomNumber}
                          </Typography>
                        </Box>
                      </Box>
                      <Chip
                        label={r.status}
                        size="small"
                        variant="outlined"
                        sx={{
                          borderColor: statusStyle.bg,
                          backgroundColor: statusStyle.bg,
                          color: statusStyle.color,
                          fontWeight: 500,
                        }}
                      />
                    </Box>

                    <Typography variant="body2" color="text.secondary" paragraph>
                      {r.type} · Capacity {r.capacity} · Floor {r.floor ?? "—"}
                    </Typography>

                    {occ && (
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          p: 2,
                          backgroundColor: "#fff5f0",
                          borderRadius: 2,
                          mb: 2,
                          border: "1px solid #ffdbce",
                        }}
                      >
                        <PersonIcon sx={{ fontSize: 18, color: "#6f331a" }} />
                        <Typography variant="body2" color="#6f331a" fontWeight={500}>
                          Occupied by: {occ.clientName}
                        </Typography>
                      </Box>
                    )}

                    {r.description && (
                      <Typography variant="body2" color="text.secondary" paragraph>
                        {r.description}
                      </Typography>
                    )}

                    <Box display="flex" gap={1.5} mt={2}>
                      <Button size="small" onClick={() => openEdit(r)} startIcon={<AddIcon sx={{ fontSize: 18 }} />}>
                        Edit
                      </Button>
                      <Button size="small" color="error" onClick={() => setDeleteTarget(r)} startIcon={<BuildIcon sx={{ fontSize: 18 }} />}>
                        Delete
                      </Button>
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
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2.5, pt: 2, minWidth: 360 }}>
          <TextField
            label="Room number"
            value={form.roomNumber}
            onChange={(e) => setForm({ ...form, roomNumber: e.target.value })}
            required
            autoComplete="off"
          />
          <Stack direction="row" spacing={2}>
            <TextField
              select
              label="Type"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              fullWidth
            >
              {roomTypes.map((t) => (
                <MenuItem key={t} value={t}>
                  {t}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label="Capacity"
              type="number"
              value={form.capacity}
              onChange={(e) => setForm({ ...form, capacity: parseInt(e.target.value, 10) || 1 })}
              fullWidth
              inputProps={{ min: 1, max: 10 }}
            />
          </Stack>
          <Stack direction="row" spacing={2}>
            <TextField
              label="Floor"
              type="number"
              value={form.floor}
              onChange={(e) => setForm({ ...form, floor: parseInt(e.target.value, 10) || 0 })}
              fullWidth
              inputProps={{ min: 0, max: 50 }}
            />
            <TextField
              select
              label="Status"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              fullWidth
            >
              {roomStatuses.map((s) => (
                <MenuItem key={s} value={s}>
                  {s}
                </MenuItem>
              ))}
            </TextField>
          </Stack>
          <TextField
            label="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            multiline
            minRows={3}
            fullWidth
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={onSave} disabled={saving}>
            {saving ? "Saving…" : "Save"}
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete room?"
        message={`Delete room ${deleteTarget?.roomNumber}? Rooms with stay history cannot be deleted.`}
        confirmLabel="Delete"
        onConfirm={onDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
}