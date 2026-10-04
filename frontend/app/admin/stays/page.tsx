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
import Chip from "@mui/material/Chip";
import ConfirmDialog from "../../../components/molecules/ConfirmDialog";
import AdminLayout from "../../../components/templates/AdminLayout";
import Loading from "../../../components/atoms/Loading";
import { useAuthGuard } from "../../../hooks/useAuthGuard";
import { apiFetch } from "../../../lib/api";
import type { Stay, Paginated, Client, Room } from "../../../types";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import AddIcon from "@mui/icons-material/Add";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import CancelIcon from "@mui/icons-material/Cancel";

const stayStatuses = ["RESERVED", "ACTIVE", "COMPLETED", "CANCELLED"] as const;

const statusStyles = {
  RESERVED: { bg: "#ffdcbd", color: "#442600", icon: LoginIcon },
  ACTIVE: { bg: "#d5e9c8", color: "#3a4a33", icon: DirectionsRunIcon },
  COMPLETED: { bg: "#ebe8e1", color: "#53433d", icon: DirectionsRunIcon },
  CANCELLED: { bg: "#ffdad6", color: "#93000a", icon: CancelIcon },
} as const;

export default function StaysPage() {
  const ready = useAuthGuard();
  const [filterStatus, setFilterStatus] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(20);
  const [data, setData] = useState<Paginated<Stay> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<{ id: string; action: "check-in" | "check-out" | "cancel"; label: string } | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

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
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load stays");
    }
  }, [filterStatus, page, rowsPerPage]);

  useEffect(() => {
    if (ready) load();
  }, [ready, load]);

  async function openCreateDialog() {
    setOpenCreate(true);
    try {
      const [cRes, rRes] = await Promise.all([
        apiFetch<Paginated<Client>>("/clients", { params: { limit: 100 } }),
        apiFetch<Paginated<Room>>("/rooms", { params: { limit: 100 } }),
      ]);
      setClients(cRes.data);
      setRooms(rRes.data);
    } catch {
      /* ignore */
    }
  }

  async function onCreate() {
    if (!selectedClient || !selectedRoom || !checkIn || !expectedCheckOut) {
      setError("Client, room, check-in and check-out are required.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await apiFetch("/stays", {
        method: "POST",
        body: JSON.stringify({
          clientId: selectedClient._id,
          roomId: selectedRoom._id,
          checkIn,
          expectedCheckOut,
          notes: notes || undefined,
        }),
      });
      setOpenCreate(false);
      setSelectedClient(null);
      setSelectedRoom(null);
      setCheckIn("");
      setExpectedCheckOut("");
      setNotes("");
      await load();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to create stay");
    } finally {
      setSaving(false);
    }
  }

  async function doAction() {
    if (!confirm) return;
    setActionLoading(true);
    setError(null);
    try {
      const endpoint = confirm.action === "check-in" ? "check-in" : confirm.action === "check-out" ? "check-out" : "cancel";
      await apiFetch(`/stays/${confirm.id}/${endpoint}`, { method: "POST" });
      setConfirm(null);
      await load();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Action failed");
    } finally {
      setActionLoading(false);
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
              <DirectionsRunIcon sx={{ fontSize: 24, color: "#fff" }} />
            </Box>
            <Typography variant="h3" fontWeight={700}>
              Stays
            </Typography>
          </Box>
          <Typography variant="body1" color="text.secondary">
            Manage reservations, check-ins, and check-outs
          </Typography>
        </Box>
        <Button variant="contained" onClick={openCreateDialog} startIcon={<AddIcon />}>
          New Stay
        </Button>
      </Box>

      <Card variant="elevation" sx={{ mb: 3 }}>
        <CardContent>
          <TextField
            select
            label="Filter by status"
            value={filterStatus}
            onChange={(e) => {
              setFilterStatus(e.target.value);
              setPage(0);
            }}
            size="small"
            sx={{ minWidth: 180 }}
          >
            <MenuItem value="">All</MenuItem>
            {stayStatuses.map((s) => (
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
            <DirectionsRunIcon sx={{ fontSize: 48, color: "#dcdad3", mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No stays found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {filterStatus ? "Try adjusting your filter" : "No stays recorded yet"}
            </Typography>
          </CardContent>
        </Card>
      )}
      {data && data.data.length > 0 && (
        <Card variant="elevation">
          <Box sx={{ overflowX: "auto" }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Guest</TableCell>
                  <TableCell>Room</TableCell>
                  <TableCell>Check-in</TableCell>
                  <TableCell>Check-out</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.data.map((s) => {
                  const client = s.clientId as unknown as { firstName?: string; lastName?: string } | null;
                  const room = s.roomId as unknown as { roomNumber?: string } | null;
                  const statusStyle = statusStyles[s.status];

                  return (
                    <TableRow key={s._id} hover>
                      <TableCell>
                        <Box display="flex" alignItems="center" gap={2}>
                          <Box
                            sx={{
                              width: 36,
                              height: 36,
                              borderRadius: "50%",
                              backgroundColor: statusStyle.bg,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: statusStyle.color,
                            }}
                          >
                            <statusStyle.icon sx={{ fontSize: 18 }} />
                          </Box>
                          <Box>
                            <Typography variant="body2" fontWeight={500}>
                              {client ? `${client.firstName} ${client.lastName}` : "Unknown"}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight={500}>
                          {room?.roomNumber ?? "—"}
                        </Typography>
                      </TableCell>
                      <TableCell>{new Date(s.checkIn).toLocaleDateString()}</TableCell>
                      <TableCell>
                        {s.actualCheckOut
                          ? new Date(s.actualCheckOut).toLocaleDateString()
                          : new Date(s.expectedCheckOut).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={s.status}
                          size="small"
                          variant="outlined"
                          sx={{
                            borderColor: statusStyle.bg,
                            backgroundColor: statusStyle.bg,
                            color: statusStyle.color,
                            fontWeight: 500,
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1}>
                          {s.status === "RESERVED" && (
                            <Button
                              size="small"
                              variant="contained"
                              color="secondary"
                              onClick={() =>
                                setConfirm({
                                  id: s._id,
                                  action: "check-in",
                                  label: `Check in ${client?.firstName ?? "guest"}?`,
                                })
                              }
                              startIcon={<LoginIcon />}
                            >
                              Check in
                            </Button>
                          )}
                          {s.status === "ACTIVE" && (
                            <Button
                              size="small"
                              variant="contained"
                              color="success"
                              onClick={() =>
                                setConfirm({
                                  id: s._id,
                                  action: "check-out",
                                  label: `Check out ${client?.firstName ?? "guest"} from Room ${room?.roomNumber ?? "?"}?`,
                                })
                              }
                              startIcon={<LogoutIcon />}
                            >
                              Check out
                            </Button>
                          )}
                          {s.status === "RESERVED" && (
                            <Button
                              size="small"
                              color="error"
                              onClick={() =>
                                setConfirm({
                                  id: s._id,
                                  action: "cancel",
                                  label: `Cancel stay for ${client?.firstName ?? "guest"}?`,
                                })
                              }
                              startIcon={<CancelIcon />}
                            >
                              Cancel
                            </Button>
                          )}
                        </Stack>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Box>
          <TablePagination
            component="div"
            count={data.meta.total}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={(_, p) => setPage(p)}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            sx={{ px: 3, pb: 2 }}
          />
        </Card>
      )}

      <Dialog open={openCreate} onClose={() => setOpenCreate(false)} maxWidth="sm" fullWidth>
        <DialogTitle>New Stay</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2.5, pt: 2, minWidth: 360 }}>
          <Autocomplete
            options={clients}
            getOptionLabel={(c) => `${c.firstName} ${c.lastName} — ${c.documentNumber}`}
            value={selectedClient}
            onChange={(_, v) => setSelectedClient(v)}
            renderInput={(params) => <TextField {...params} label="Client" required />}
            freeSolo={false}
            filterOptions={(options, state) =>
              options.filter((o) =>
                `${o.firstName} ${o.lastName} ${o.documentNumber}`.toLowerCase().includes(state.inputValue.toLowerCase())
              )
            }
          />
          <Autocomplete
            options={rooms.filter((r) => r.status === "AVAILABLE")}
            getOptionLabel={(r) => `Room ${r.roomNumber} — ${r.type} · Capacity ${r.capacity}`}
            value={selectedRoom}
            onChange={(_, v) => setSelectedRoom(v)}
            renderInput={(params) => <TextField {...params} label="Available Room" required />}
            filterOptions={(options, state) =>
              options.filter((o) =>
                `Room ${o.roomNumber} ${o.type}`.toLowerCase().includes(state.inputValue.toLowerCase())
              )
            }
          />
          <Stack direction="row" spacing={2}>
            <TextField
              label="Check-in"
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              InputLabelProps={{ shrink: true }}
              required
              fullWidth
            />
            <TextField
              label="Expected check-out"
              type="date"
              value={expectedCheckOut}
              onChange={(e) => setExpectedCheckOut(e.target.value)}
              InputLabelProps={{ shrink: true }}
              required
              fullWidth
            />
          </Stack>
          <TextField label="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} multiline minRows={2} fullWidth />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCreate(false)}>Cancel</Button>
          <Button variant="contained" onClick={onCreate} disabled={saving}>
            {saving ? "Saving…" : "Create"}
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={!!confirm}
        title={confirm?.action === "check-in" ? "Check in?" : confirm?.action === "check-out" ? "Check out?" : "Cancel stay?"}
        message={confirm?.label ?? ""}
        confirmLabel={confirm?.action === "cancel" ? "Cancel Stay" : "Confirm"}
        onConfirm={doAction}
        onCancel={() => setConfirm(null)}
        loading={actionLoading}
      />
    </AdminLayout>
  );
}