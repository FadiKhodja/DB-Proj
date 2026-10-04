"use client";
import { useEffect, useState, useCallback } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import TablePagination from "@mui/material/TablePagination";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import Autocomplete from "@mui/material/Autocomplete";
import AdminLayout from "../../../components/templates/AdminLayout";
import Loading from "../../../components/atoms/Loading";
import EmptyState from "../../../components/atoms/EmptyState";
import { StayStatusBadge } from "../../../components/atoms/StatusBadge";
import ConfirmDialog from "../../../components/molecules/ConfirmDialog";
import { useAuthGuard } from "../../../hooks/useAuthGuard";
import { apiFetch } from "../../../lib/api";
import type { Stay, Paginated, Client, Room } from "../../../types";

const stayStatuses = ["RESERVED", "ACTIVE", "COMPLETED", "CANCELLED"] as const;

export default function StaysPage() {
  const ready = useAuthGuard();
  const [filterStatus, setFilterStatus] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(20);
  const [data, setData] = useState<Paginated<Stay> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<{ id: string; action: "check-in" | "check-out" | "cancel"; label: string } | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  // Create dialog
  const [openCreate, setOpenCreate] = useState(false);
  const [clients, setClients] = useState<Client[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [checkIn, setCheckIn] = useState("");
  const [expectedCheckOut, setExpectedCheckOut] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      setError(null);
      const res = await apiFetch<Paginated<Stay>>("/stays", { params: { status: filterStatus || undefined, page: page + 1, limit: rowsPerPage } });
      setData(res);
    } catch (e: unknown) { setError(e instanceof Error ? e.message : "Failed to load stays"); }
  }, [filterStatus, page, rowsPerPage]);

  useEffect(() => { if (ready) load(); }, [ready, load]);

  async function openCreateDialog() {
    setOpenCreate(true);
    try {
      const [cRes, rRes] = await Promise.all([
        apiFetch<Paginated<Client>>("/clients", { params: { limit: 100 } }),
        apiFetch<Paginated<Room>>("/rooms", { params: { limit: 100 } }),
      ]);
      setClients(cRes.data); setRooms(rRes.data);
    } catch { /* ignore */ }
  }

  async function onCreate() {
    if (!selectedClient || !selectedRoom || !checkIn || !expectedCheckOut) { setError("Client, room, check-in and check-out are required."); return; }
    setSaving(true); setError(null);
    try {
      await apiFetch("/stays", { method: "POST", body: JSON.stringify({ clientId: selectedClient._id, roomId: selectedRoom._id, checkIn, expectedCheckOut, notes: notes || undefined }) });
      setOpenCreate(false); setSelectedClient(null); setSelectedRoom(null); setCheckIn(""); setExpectedCheckOut(""); setNotes("");
      await load();
    } catch (e: unknown) { setError(e instanceof Error ? e.message : "Failed to create stay"); }
    finally { setSaving(false); }
  }

  async function doAction() {
    if (!confirm) return;
    setActionLoading(true); setError(null);
    try {
      const endpoint = confirm.action === "check-in" ? "check-in" : confirm.action === "check-out" ? "check-out" : "cancel";
      await apiFetch(`/stays/${confirm.id}/${endpoint}`, { method: "POST" });
      setConfirm(null); await load();
    } catch (e: unknown) { setError(e instanceof Error ? e.message : "Action failed"); }
    finally { setActionLoading(false); }
  }

  if (!ready) return <Loading />;

  return (
    <AdminLayout>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2} flexWrap="wrap" gap={2}>
        <Typography variant="h5" fontWeight={700}>Stays</Typography>
        <Button variant="contained" onClick={openCreateDialog}>New Stay</Button>
      </Box>

      <Stack direction="row" spacing={2} mb={2} flexWrap="wrap">
        <TextField select label="Filter by status" value={filterStatus} onChange={(e) => { setFilterStatus(e.target.value); setPage(0); }} size="small" sx={{ minWidth: 180 }}>
          <MenuItem value="">All</MenuItem>
          {stayStatuses.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
        </TextField>
      </Stack>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {!data && !error && <Loading />}
      {data && data.data.length === 0 && <EmptyState message="No stays found." />}
      {data && data.data.length > 0 && (
        <Card variant="outlined">
          <Box sx={{ overflowX: "auto" }}>
            <Table size="small">
              <TableHead>
                <TableRow><TableCell>Client</TableCell><TableCell>Room</TableCell><TableCell>Check-in</TableCell><TableCell>Check-out</TableCell><TableCell>Status</TableCell><TableCell>Actions</TableCell></TableRow>
              </TableHead>
              <TableBody>
                {data.data.map((s) => {
                  const client = s.clientId as unknown as { firstName?: string; lastName?: string } | null;
                  const room = s.roomId as unknown as { roomNumber?: string } | null;
                  return (
                    <TableRow key={s._id} hover>
                      <TableCell>{client ? `${client.firstName} ${client.lastName}` : String(s.clientId).slice(-6)}</TableCell>
                      <TableCell>{room?.roomNumber ?? String(s.roomId).slice(-6)}</TableCell>
                      <TableCell>{new Date(s.checkIn).toLocaleDateString()}</TableCell>
                      <TableCell>{s.actualCheckOut ? new Date(s.actualCheckOut).toLocaleDateString() : new Date(s.expectedCheckOut).toLocaleDateString()}</TableCell>
                      <TableCell><StayStatusBadge status={s.status} /></TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={0.5}>
                          {s.status === "RESERVED" && <Button size="small" onClick={() => setConfirm({ id: s._id, action: "check-in", label: `Check in ${client?.firstName ?? "client"}?` })}>Check in</Button>}
                          {s.status === "ACTIVE" && <Button size="small" color="success" onClick={() => setConfirm({ id: s._id, action: "check-out", label: `Check out ${client?.firstName ?? "client"} from Room ${room?.roomNumber ?? "?"}?` })}>Check out</Button>}
                          {s.status === "RESERVED" && <Button size="small" color="error" onClick={() => setConfirm({ id: s._id, action: "cancel", label: `Cancel stay for ${client?.firstName ?? "client"}?` })}>Cancel</Button>}
                        </Stack>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Box>
          <TablePagination component="div" count={data.meta.total} page={page} rowsPerPage={rowsPerPage} onPageChange={(_, p) => setPage(p)} onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }} />
        </Card>
      )}

      <Dialog open={openCreate} onClose={() => setOpenCreate(false)} maxWidth="sm" fullWidth>
        <DialogTitle>New Stay</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
          <Autocomplete options={clients} getOptionLabel={(c) => `${c.firstName} ${c.lastName} — ${c.documentNumber}`} value={selectedClient} onChange={(_, v) => setSelectedClient(v)} renderInput={(params) => <TextField {...params} label="Client" required />} />
          <Autocomplete options={rooms} getOptionLabel={(r) => `Room ${r.roomNumber} — ${r.type} · ${r.status}`} value={selectedRoom} onChange={(_, v) => setSelectedRoom(v)} renderInput={(params) => <TextField {...params} label="Room" required />} />
          <Stack direction="row" spacing={2}>
            <TextField label="Check-in" type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} InputLabelProps={{ shrink: true }} required fullWidth />
            <TextField label="Expected check-out" type="date" value={expectedCheckOut} onChange={(e) => setExpectedCheckOut(e.target.value)} InputLabelProps={{ shrink: true }} required fullWidth />
          </Stack>
          <TextField label="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} multiline minRows={2} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCreate(false)}>Cancel</Button>
          <Button variant="contained" onClick={onCreate} disabled={saving}>{saving ? "Saving…" : "Create"}</Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog open={!!confirm} title={confirm?.action === "check-in" ? "Check in?" : confirm?.action === "check-out" ? "Check out?" : "Cancel stay?"} message={confirm?.label ?? ""} confirmLabel={confirm?.action === "cancel" ? "Cancel Stay" : "Confirm"} onConfirm={doAction} onCancel={() => setConfirm(null)} loading={actionLoading} />
    </AdminLayout>
  );
}
