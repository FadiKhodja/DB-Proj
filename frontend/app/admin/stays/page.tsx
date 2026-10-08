"use client";
import { useEffect, useState, useCallback } from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Autocomplete from "@mui/material/Autocomplete";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TablePagination from "@mui/material/TablePagination";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Alert from "@mui/material/Alert";
import Chip from "@mui/material/Chip";
import { StayStatusBadge } from "@/components/atoms/StatusBadge";
import { useT } from "@/hooks/useLocale";
import type { Client, Room, Stay, Paginated } from "@/types";
import { apiFetch } from "@/lib/api";
import { getErrorMessage } from "@/lib/errorCodes";
import AddIcon from "@mui/icons-material/Add";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import CancelIcon from "@mui/icons-material/Cancel";
import PrintIcon from "@mui/icons-material/Print";
import TravelerCardReceipt from "@/components/organisms/TravelerCardReceipt";
import ForeignTravelerCardReceipt from "@/components/organisms/ForeignTravelerCardReceipt";

const stayStatuses = ["RESERVED", "ACTIVE", "COMPLETED", "CANCELLED"] as const;
const actionLabels: Record<string, string> = {
  "check-in": "checkIn",
  "check-out": "checkOut",
  cancel: "cancelStay",
};

export default function StaysPage() {
  const { t, tEnum, formatDate, isRtl } = useT();
  const [stays, setStays] = useState<Stay[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [statusFilter, setStatusFilter] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [printStayData, setPrintStayData] = useState<{ client: Client; stay: Stay; roomNumber: string } | null>(null);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogTitle, setDialogTitle] = useState("");
  const [dialogMessage, setDialogMessage] = useState("");
  const [dialogConfirmLabel, setDialogConfirmLabel] = useState("");
  const [dialogAction, setDialogAction] = useState<"check-in" | "check-out" | "cancel" | null>(null);
  const [confirming, setConfirming] = useState(false);

  const [newStayDialogOpen, setNewStayDialogOpen] = useState(false);
  const [newStayForm, setNewStayForm] = useState({
    clientId: "",
    roomId: "",
    checkIn: "",
    expectedCheckOut: "",
    notes: "",
  });
  const [newStayError, setNewStayError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [staysRes, clientsRes, roomsRes] = await Promise.all([
        apiFetch<Paginated<Stay>>(`/stays?page=${page + 1}&limit=${rowsPerPage}${statusFilter ? `&status=${statusFilter}` : ""}`),
        apiFetch<Paginated<Client>>("/clients?limit=1000"),
        apiFetch<Paginated<Room>>("/rooms?limit=1000"),
      ]);
      setStays(staysRes.data);
      setTotal(staysRes.meta.total);
      setClients(clientsRes.data);
      setRooms(roomsRes.data.filter((r) => r.status === "AVAILABLE"));
    } catch (err: unknown) {
      setError(getErrorMessage(err, t));
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, statusFilter, t]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const [actionStayId, setActionStayId] = useState<string | null>(null);
  const [selectedStay, setSelectedStay] = useState<Stay | null>(null);

  const handleOpenAction = (action: "check-in" | "check-out" | "cancel", stay: Stay) => {
    const clientName = typeof stay.clientId === "object" ? `${stay.clientId.firstName} ${stay.clientId.lastName}` : t("unknown");
    const roomNumber = typeof stay.roomId === "object" ? stay.roomId.roomNumber : "?";
    setActionStayId(stay._id);
    setSelectedStay(stay);
    setDialogAction(action);
    setDialogTitle(t(`${actionLabels[action]}DialogTitle`));
    setDialogMessage(
      action === "check-in"
        ? t("checkInConfirm", { firstName: clientName })
        : action === "check-out"
        ? t("checkOutConfirm", { firstName: clientName, roomNumber })
        : t("cancelStayConfirm", { firstName: clientName })
    );
    setDialogConfirmLabel(t(`${actionLabels[action] === "cancelStay" ? "cancelStayButton" : actionLabels[action]}`));
    setDialogOpen(true);
  };

  const handleConfirm = async () => {
    if (!dialogAction || !actionStayId) return;
    setConfirming(true);
    try {
      const endpoint = dialogAction === "check-in" ? "check-in" : dialogAction === "check-out" ? "check-out" : "cancel";
      await apiFetch(`/stays/${actionStayId}/${endpoint}`, { method: "POST" });
      setDialogOpen(false);
      setActionStayId(null);
      fetchAll();
    } catch (err: unknown) {
      setError(getErrorMessage(err, t));
    } finally {
      setConfirming(false);
    }
  };

  const handleNewStayOpen = () => {
    setNewStayForm({
      clientId: "",
      roomId: "",
      checkIn: new Date().toISOString().split("T")[0],
      expectedCheckOut: new Date(Date.now() + 86400000).toISOString().split("T")[0],
      notes: "",
    });
    setNewStayError(null);
    setNewStayDialogOpen(true);
  };

  const handleNewStaySave = async () => {
    setCreating(true);
    setNewStayError(null);
    try {
      const payload = {
        clientId: newStayForm.clientId,
        roomId: newStayForm.roomId,
        checkIn: newStayForm.checkIn,
        expectedCheckOut: newStayForm.expectedCheckOut,
        notes: newStayForm.notes || undefined,
      };
      if (!payload.clientId || !payload.roomId || !payload.checkIn || !payload.expectedCheckOut) {
        throw new Error(t("requiredFields"));
      }
      if (new Date(payload.expectedCheckOut) <= new Date(payload.checkIn)) {
        throw new Error(t("errors.invalidDates"));
      }
      await apiFetch("/stays", { method: "POST", body: JSON.stringify(payload) });
      setNewStayDialogOpen(false);
      fetchAll();
    } catch (err: unknown) {
      setNewStayError(getErrorMessage(err, t));
    } finally {
      setCreating(false);
    }
  };

  const handleStatusChange = (value: string) => {
    setStatusFilter(value);
    setPage(0);
  };

  const handlePageChange = (_: unknown, newPage: number) => setPage(newPage);
  const handleRowsPerPageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(Number(e.target.value));
    setPage(0);
  };

  const getClientLabel = (client: Client) => `${client.firstName} ${client.lastName} (${tEnum.documentType(client.documentType)}: ${client.documentNumber})`;
  const getRoomLabel = (room: Room) => `${t("roomNumber", { roomNumber: room.roomNumber })} — ${tEnum.roomType(room.type)} · ${t("capacity")} ${room.capacity}`;

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4, flexWrap: "wrap", gap: 2 }}>
        <Box>
          <Typography variant="h3" gutterBottom>
            {t("stays")}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {t("staysSubtitle")}
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleNewStayOpen}>
          {t("newStay")}
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      <Box sx={{ mb: 3 }}>
        <TextField
          select
          label={t("filterByStatusStays")}
          value={statusFilter}
          onChange={(e) => handleStatusChange(e.target.value)}
          size="small"
          sx={{ minWidth: 220 }}
        >
          <MenuItem value="">{t("all")}</MenuItem>
          {stayStatuses.map((s) => (
            <MenuItem key={s} value={s}>
              {tEnum.stayStatus(s)}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" py={6}>{t("loading")}</Box>
      ) : total === 0 ? (
        <Box textAlign="center" py={6}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            {statusFilter ? t("noStaysFound") : t("noStaysRecorded")}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ display: "block" }}>
            {statusFilter ? t("adjustFilter") : t("adjustFilter")}
          </Typography>
        </Box>
      ) : (
        <>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>{t("guestLabel")}</TableCell>
                  <TableCell>{t("roomLabel")}</TableCell>
                  <TableCell>{t("checkInDate")}</TableCell>
                  <TableCell>{t("checkOutDate")}</TableCell>
                  <TableCell>{t("status")}</TableCell>
                  <TableCell sx={{ textAlign: isRtl ? "left" : "right" }}>{t("actions")}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {stays.map((s) => (
                  <TableRow key={s._id} hover>
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Typography variant="body2" fontWeight={600} color="text.primary">
                          {typeof s.clientId === "object" ? `${s.clientId.firstName} ${s.clientId.lastName}` : t("unknown")}
                        </Typography>
                        {typeof s.clientId === "object" && s.clientId.isBlacklisted && (
                          <Chip label={t("blocked") || "محظور"} size="small" color="error" />
                        )}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.primary">
                        {typeof s.roomId === "object" ? `${t("room")} ${s.roomId.roomNumber}` : t("unknown")}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.primary">
                        {formatDate(s.checkIn)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.primary">
                        {s.actualCheckOut ? formatDate(s.actualCheckOut) : formatDate(s.expectedCheckOut)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <StayStatusBadge status={s.status} />
                    </TableCell>
                    <TableCell sx={{ textAlign: isRtl ? "left" : "right" }}>
                      <Box sx={{ display: "flex", gap: 1, justifyContent: "flex-end" }}>
                        <Button
                          size="small"
                          variant="outlined"
                          startIcon={<PrintIcon />}
                          onClick={() => {
                            if (typeof s.clientId === "object") {
                              const roomNum = typeof s.roomId === "object" ? s.roomId.roomNumber : "—";
                              setPrintStayData({ client: s.clientId, stay: s, roomNumber: roomNum });
                            }
                          }}
                        >
                          {t("printTravelerCard") || "بطاقة المسافر"}
                        </Button>
                        {s.status === "RESERVED" && (
                          <Button size="small" variant="contained" startIcon={<LoginIcon />} onClick={() => handleOpenAction("check-in", s)}>
                            {t("checkIn")}
                          </Button>
                        )}
                        {s.status === "ACTIVE" && (
                          <Button size="small" variant="contained" color="secondary" startIcon={<LogoutIcon />} onClick={() => handleOpenAction("check-out", s)}>
                            {t("checkOut")}
                          </Button>
                        )}
                        {(s.status === "RESERVED" || s.status === "ACTIVE") && (
                          <Button size="small" color="error" startIcon={<CancelIcon />} onClick={() => handleOpenAction("cancel", s)}>
                            {t("cancelStay")}
                          </Button>
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            count={total}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
            labelRowsPerPage={t("mui.tablePagination.rowsPerPage")}
            labelDisplayedRows={({ from, to, count }) => t("mui.tablePagination.displayedRows", { from, to, count })}
          />
        </>
      )}

      <Dialog open={dialogOpen} onClose={() => { setDialogOpen(false); setActionStayId(null); setSelectedStay(null); }} maxWidth="sm" fullWidth>
        <DialogTitle>{dialogTitle}</DialogTitle>
        <DialogContent>
          <Typography paragraph>{dialogMessage}</Typography>
          {selectedStay && (
            <Box sx={{ backgroundColor: "#fcf9f2", p: 2, borderRadius: 2, border: "1px solid #ebe8e1", mt: 1 }}>
              <Typography variant="subtitle2" fontWeight={600} color="text.secondary" gutterBottom>
                {t("stayDetails")}
              </Typography>
              <Box display="flex" justifyContent="space-between" mb={0.5}>
                <Typography variant="body2" color="text.secondary">{t("guestLabel")}:</Typography>
                <Typography variant="body2" fontWeight={600}>
                  {typeof selectedStay.clientId === "object" ? `${selectedStay.clientId.firstName} ${selectedStay.clientId.lastName}` : t("unknown")}
                </Typography>
              </Box>
              <Box display="flex" justifyContent="space-between" mb={0.5}>
                <Typography variant="body2" color="text.secondary">{t("roomLabel")}:</Typography>
                <Typography variant="body2" fontWeight={600}>
                  {typeof selectedStay.roomId === "object" ? `Room ${selectedStay.roomId.roomNumber}` : t("unknown")}
                </Typography>
              </Box>
              <Box display="flex" justifyContent="space-between" mb={0.5}>
                <Typography variant="body2" color="text.secondary">{t("checkInDate")}:</Typography>
                <Typography variant="body2">{formatDate(selectedStay.checkIn)}</Typography>
              </Box>
              <Box display="flex" justifyContent="space-between">
                <Typography variant="body2" color="text.secondary">{t("checkOutDate")}:</Typography>
                <Typography variant="body2">{formatDate(selectedStay.expectedCheckOut)}</Typography>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setDialogOpen(false); setActionStayId(null); setSelectedStay(null); }}>{t("cancel")}</Button>
          <Button variant="contained" color={dialogAction === "cancel" ? "error" : "primary"} onClick={handleConfirm} disabled={confirming}>
            {confirming ? "..." : dialogConfirmLabel}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={newStayDialogOpen} onClose={() => setNewStayDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{t("newStayTitle")}</DialogTitle>
        <DialogContent>
          {newStayError && <Alert severity="error" sx={{ mb: 2 }}>{newStayError}</Alert>}
          <Box component="form" sx={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 320 }}>
            <Autocomplete
              options={clients}
              getOptionLabel={getClientLabel}
              dir={isRtl ? "rtl" : "ltr"}
              sx={{ "& .MuiAutocomplete-option": { textAlign: isRtl ? "right" : "left" } }}
              renderInput={(params) => (
                <TextField {...params} label={t("clientLabel")} fullWidth required />
              )}
              value={clients.find((c) => c._id === newStayForm.clientId) || null}
              onChange={(_, value) => setNewStayForm({ ...newStayForm, clientId: value?._id ?? "" })}
              freeSolo={false}
              clearOnBlur={false}
              clearOnEscape={true}
            />
            <Autocomplete
              options={rooms}
              getOptionLabel={getRoomLabel}
              dir={isRtl ? "rtl" : "ltr"}
              sx={{ "& .MuiAutocomplete-option": { textAlign: isRtl ? "right" : "left" } }}
              renderInput={(params) => (
                <TextField {...params} label={t("availableRoomLabel")} fullWidth required />
              )}
              value={rooms.find((r) => r._id === newStayForm.roomId) || null}
              onChange={(_, value) => setNewStayForm({ ...newStayForm, roomId: value?._id ?? "" })}
              freeSolo={false}
              clearOnBlur={false}
              clearOnEscape={true}
            />
            <Box sx={{ display: "flex", gap: 2 }}>
              <TextField
                label={t("checkInDateLabel")}
                type="date"
                value={newStayForm.checkIn}
                onChange={(e) => setNewStayForm({ ...newStayForm, checkIn: e.target.value })}
                fullWidth
                InputLabelProps={{ shrink: true }}
                required
              />
              <TextField
                label={t("expectedCheckOutLabel")}
                type="date"
                value={newStayForm.expectedCheckOut}
                onChange={(e) => setNewStayForm({ ...newStayForm, expectedCheckOut: e.target.value })}
                fullWidth
                InputLabelProps={{ shrink: true }}
                required
              />
            </Box>
            <TextField
              label={t("notesLabel")}
              value={newStayForm.notes}
              onChange={(e) => setNewStayForm({ ...newStayForm, notes: e.target.value })}
              multiline
              minRows={3}
              fullWidth
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setNewStayDialogOpen(false)}>{t("cancel")}</Button>
          <Button variant="contained" onClick={handleNewStaySave} disabled={creating}>
            {creating ? t("creating") : t("create")}
          </Button>
        </DialogActions>
      </Dialog>

      {printStayData && (
        printStayData.client.isForeign ? (
          <ForeignTravelerCardReceipt
            client={printStayData.client}
            stay={printStayData.stay}
            roomNumber={printStayData.roomNumber}
            onClose={() => setPrintStayData(null)}
          />
        ) : (
          <TravelerCardReceipt
            client={printStayData.client}
            stay={printStayData.stay}
            roomNumber={printStayData.roomNumber}
            onClose={() => setPrintStayData(null)}
          />
        )
      )}
    </Container>
  );
}