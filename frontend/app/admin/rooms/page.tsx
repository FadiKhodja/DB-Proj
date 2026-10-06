"use client";
import { useEffect, useState, useCallback } from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Alert from "@mui/material/Alert";
import { RoomStatusBadge } from "@/components/atoms/StatusBadge";
import { useT } from "@/hooks/useLocale";
import type { Room, Paginated } from "@/types";
import { apiFetch } from "@/lib/api";
import { getErrorMessage } from "@/lib/errorCodes";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import HotelIcon from "@mui/icons-material/Hotel";

const roomTypes = ["SINGLE", "DOUBLE", "TRIPLE", "SUITE", "OTHER"] as const;
const roomStatuses = ["AVAILABLE", "OCCUPIED", "MAINTENANCE"] as const;

const statusStyles = {
  AVAILABLE: { bg: "#d5e9c8", color: "#3a4a33" },
  OCCUPIED: { bg: "#ffdcbd", color: "#442600" },
  MAINTENANCE: { bg: "#ffdad6", color: "#93000a" },
} as const;

export default function RoomsPage() {
  const { t, tEnum } = useT();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [statusFilter, setStatusFilter] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [formData, setFormData] = useState({
    roomNumber: "",
    name: "",
    type: "DOUBLE",
    capacity: 2,
    floor: 0,
    status: "AVAILABLE",
    description: "",
  });
  const [dialogError, setDialogError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingRoom, setDeletingRoom] = useState<Room | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchRooms = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      params.set("page", String(page + 1));
      params.set("limit", String(rowsPerPage));
      if (statusFilter) params.set("status", statusFilter);
      const res = await apiFetch<Paginated<Room>>(`/rooms?${params.toString()}`);
      setRooms(res.data);
      setTotal(res.meta.total);
    } catch {
      setError(t("loadFailed"));
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, statusFilter, t]);

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  const handleOpenAdd = () => {
    setEditingRoom(null);
    setFormData({
      roomNumber: "",
      name: "",
      type: "DOUBLE",
      capacity: 2,
      floor: 0,
      status: "AVAILABLE",
      description: "",
    });
    setDialogError(null);
    setDialogOpen(true);
  };

  const handleOpenEdit = (room: Room) => {
    setEditingRoom(room);
    setFormData({
      roomNumber: room.roomNumber,
      name: room.name ?? "",
      type: room.type,
      capacity: room.capacity,
      floor: room.floor ?? 0,
      status: room.status,
      description: room.description ?? "",
    });
    setDialogError(null);
    setDialogOpen(true);
  };

  const handleSave = async () => {
    setDialogError(null);
    if (!formData.roomNumber.trim()) {
      setDialogError(t("roomNumberLabel") + ": " + t("errors.notFound"));
      return;
    }
    if (formData.capacity <= 0) {
      setDialogError(t("capacityLabel") + " > 0");
      return;
    }
    if (formData.floor < 0) {
      setDialogError(t("floorLabel") + " >= 0");
      return;
    }
    setSaving(true);
    try {
      if (editingRoom) {
        await apiFetch(`/rooms/${editingRoom._id}`, {
          method: "PATCH",
          body: JSON.stringify(formData),
        });
      } else {
        await apiFetch("/rooms", {
          method: "POST",
          body: JSON.stringify(formData),
        });
      }
      setDialogOpen(false);
      fetchRooms();
    } catch (err: unknown) {
      setDialogError(getErrorMessage(err, t));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingRoom) return;
    setDeleting(true);
    try {
      await apiFetch(`/rooms/${deletingRoom._id}`, { method: "DELETE" });
      setDeleteDialogOpen(false);
      fetchRooms();
    } catch (err: unknown) {
      setError(getErrorMessage(err, t));
    } finally {
      setDeleting(false);
      setDeletingRoom(null);
    }
  };

  const handleStatusChange = (value: string) => {
    setStatusFilter(value);
    setPage(0);
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4, flexWrap: "wrap", gap: 2 }}>
        <Box>
          <Typography variant="h3" gutterBottom>
            {t("rooms")}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {t("roomsSubtitle")}
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpenAdd}>
          {t("addRoom")}
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      <Box sx={{ mb: 3 }}>
        <TextField
          select
          label={t("filterByStatus")}
          value={statusFilter}
          onChange={(e) => handleStatusChange(e.target.value)}
          size="small"
          sx={{ minWidth: 220 }}
        >
          <MenuItem value="">{t("all")}</MenuItem>
          {roomStatuses.map((s) => (
            <MenuItem key={s} value={s}>
              {tEnum.roomStatus(s)}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" py={6}>{t("loading")}</Box>
      ) : total === 0 ? (
        <Box textAlign="center" py={6}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            {statusFilter ? t("noRoomsFound") : t("noRoomsYet")}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ display: "block" }}>
            {statusFilter ? t("adjustFilter") : t("adjustFilter")}
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {rooms.map((r) => (
            <Grid item key={r._id} xs={12} sm={6} lg={4}>
              <Card variant="outlined" sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <CardContent sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                    <Typography variant="h6" fontWeight={600} color="text.primary">
                      {t("roomNumber", { roomNumber: r.roomNumber })}
                    </Typography>
                    <RoomStatusBadge status={r.status} />
                  </Box>
                  <Typography variant="body2" color="text.secondary" paragraph sx={{ flex: 1 }}>
                    {t("typeCapacityFloor", { type: tEnum.roomType(r.type), capacity: r.capacity, floor: r.floor ?? t("notProvided") })}
                  </Typography>
                  {r.status === "OCCUPIED" && (
                    <Box sx={{ mt: 2, p: 1.5, backgroundColor: "#fff8f0", borderRadius: 1, border: "1px solid #ffdcbd" }}>
                      <Typography variant="body2" color="#663a00" fontWeight={500}>
                        {t("occupiedBy", {
                          clientName:
                            r.currentStay && typeof r.currentStay.clientId === "object"
                              ? `${r.currentStay.clientId.firstName} ${r.currentStay.clientId.lastName}`
                              : t("guestSingular", { count: 1 }) || "Guest",
                        })}
                      </Typography>
                    </Box>
                  )}
                </CardContent>
                <Box sx={{ p: 2, pt: 0, borderTop: "1px solid #ebe8e1", display: "flex", gap: 1, justifyContent: "flex-end" }}>
                  <Button size="small" startIcon={<EditIcon />} onClick={() => handleOpenEdit(r)}>
                    {t("edit")}
                  </Button>
                  <Button size="small" color="error" startIcon={<DeleteIcon />} onClick={() => { setDeletingRoom(r); setDeleteDialogOpen(true); }}>
                    {t("delete")}
                  </Button>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingRoom ? t("editRoom") : t("addRoomTitle")}</DialogTitle>
        <DialogContent>
          {dialogError && <Alert severity="error" sx={{ mb: 2 }}>{dialogError}</Alert>}
          <Box component="form" sx={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 320 }}>
            <TextField
              label={t("roomNumberLabel")}
              value={formData.roomNumber}
              onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
              required
              fullWidth
              error={!!dialogError && dialogError.includes("roomNumber")}
            />
            <TextField
              label={t("typeLabel")}
              select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              fullWidth
            >
              {roomTypes.map((rt) => (
                <MenuItem key={rt} value={rt}>
                  {tEnum.roomType(rt)}
                </MenuItem>
              ))}
            </TextField>
            <Box sx={{ display: "flex", gap: 2 }}>
              <TextField
                label={t("capacityLabel")}
                type="number"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: Number(e.target.value) })}
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                label={t("floorLabel")}
                type="number"
                value={formData.floor}
                onChange={(e) => setFormData({ ...formData, floor: Number(e.target.value) })}
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
            </Box>
            <TextField
              label={t("statusLabel")}
              select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              fullWidth
            >
              {roomStatuses.map((rs) => (
                <MenuItem key={rs} value={rs}>
                  {tEnum.roomStatus(rs)}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label={t("descriptionLabel")}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              multiline
              minRows={3}
              fullWidth
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>{t("cancel")}</Button>
          <Button variant="contained" onClick={handleSave} disabled={saving}>
            {saving ? t("saving") : t("save")}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{t("deleteRoom")}</DialogTitle>
        <DialogContent>
          <Typography>{t("deleteRoomConfirm", { roomNumber: deletingRoom?.roomNumber ?? "" })}</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setDeleteDialogOpen(false); setDeletingRoom(null); }}>{t("cancel")}</Button>
          <Button variant="contained" color="error" onClick={handleDelete} disabled={deleting}>
            {deleting ? "..." : t("delete")}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}