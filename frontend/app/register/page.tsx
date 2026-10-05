"use client";
import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import HotelIcon from "@mui/icons-material/Hotel";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import RefreshIcon from "@mui/icons-material/Refresh";
import PrintIcon from "@mui/icons-material/Print";
import { API_URL, ApiError } from "@/lib/api";
import { getErrorMessage } from "@/lib/errorCodes";
import type { Room } from "@/types";
import { useT } from "@/hooks/useLocale";

const documentTypes = ["NATIONAL_ID", "PASSPORT", "DRIVING_LICENSE", "RESIDENCE_CARD", "OTHER"] as const;

interface ReceiptData {
  guestName: string;
  documentType: string;
  documentNumber: string;
  roomNumber: string;
  checkIn: string;
  expectedCheckOut: string;
  isReturning: boolean;
}

export default function RegisterPage() {
  const { t, tEnum, formatDate } = useT();
  const searchParams = useSearchParams();
  const roomTypeParam = searchParams.get("roomType");

  const [rooms, setRooms] = useState<Room[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [roomFetchError, setRoomFetchError] = useState(false);

  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    placeOfBirth: "",
    nationality: "",
    phone: "",
    address: "",
    documentType: "NATIONAL_ID",
    documentNumber: "",
    roomId: "",
    checkIn: today,
    expectedCheckOut: tomorrow,
    notes: "",
  });

  const fetchRooms = useCallback(() => {
    setRoomFetchError(false);
    fetch(`${API_URL}/rooms?limit=100`)
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then((j) => {
        const available = (j.data ?? []).filter((r: Room) => r.status === "AVAILABLE");
        setRooms(j.data ?? []);
        if (roomTypeParam && available.length > 0) {
          const match = available.find((r: Room) => r.type === roomTypeParam.toUpperCase());
          if (match) setForm((s) => ({ ...s, roomId: match._id }));
        }
      })
      .catch(() => setRoomFetchError(true));
  }, [roomTypeParam]);

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  function handleFileSelect(selectedFile: File | null) {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(selectedFile);
    if (selectedFile && selectedFile.type.startsWith("image/")) {
      setPreviewUrl(URL.createObjectURL(selectedFile));
    } else {
      setPreviewUrl(null);
    }
  }

  function update(k: string, v: string) {
    setForm((s) => ({ ...s, [k]: v }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setReceipt(null);

    if (form.checkIn && form.expectedCheckOut && new Date(form.expectedCheckOut) <= new Date(form.checkIn)) {
      setError(t("errors.invalidDates") || "Check-out date must be after check-in date");
      return;
    }

    setLoading(true);
    try {
      const fd = new FormData();
      for (const [k, v] of Object.entries(form)) if (v) fd.set(k, v);
      if (file) fd.set("documentImage", file);

      const res = await fetch(`${API_URL}/registration`, { method: "POST", body: fd });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new ApiError(body.message ?? t("registrationFailed"), res.status, body);

      const selectedRoom = rooms.find((r) => r._id === form.roomId);

      setReceipt({
        guestName: `${form.firstName} ${form.lastName}`,
        documentType: tEnum.documentType(form.documentType),
        documentNumber: form.documentNumber,
        roomNumber: selectedRoom ? selectedRoom.roomNumber : "-",
        checkIn: form.checkIn,
        expectedCheckOut: form.expectedCheckOut,
        isReturning: Boolean(body.isReturning),
      });

      setForm({
        firstName: "",
        lastName: "",
        dateOfBirth: "",
        placeOfBirth: "",
        nationality: "",
        phone: "",
        address: "",
        documentType: "NATIONAL_ID",
        documentNumber: "",
        roomId: "",
        checkIn: today,
        expectedCheckOut: tomorrow,
        notes: "",
      });
      handleFileSelect(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, t));
    } finally {
      setLoading(false);
    }
  }

  const availableRooms = rooms.filter((r) => r.status === "AVAILABLE");

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 3, sm: 5 } }}>
      <Box textAlign="center" mb={5}>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 56,
            height: 56,
            borderRadius: 3,
            background: "linear-gradient(135deg, #6f331a 0%, #8c4a2f 100%)",
            mb: 3,
            boxShadow: "0 6px 16px rgba(111,51,26,0.25)",
          }}
        >
          <HotelIcon sx={{ fontSize: 28, color: "#fff" }} />
        </Box>
        <Typography variant="h3" fontWeight={700} gutterBottom>
          {t("registration")}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {t("mobileFriendlyCheckIn")}
        </Typography>
      </Box>

      {receipt ? (
        <Card variant="elevation" sx={{ p: { xs: 3, sm: 4 }, textAlign: "center", borderTop: "6px solid #52634a" }}>
          <CardContent>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 64,
                height: 64,
                borderRadius: "50%",
                backgroundColor: "#f0f5ec",
                color: "#52634a",
                mb: 2,
              }}
            >
              <CheckCircleIcon sx={{ fontSize: 40 }} />
            </Box>
            <Typography variant="h4" fontWeight={700} gutterBottom color="text.primary">
              {receipt.isReturning ? t("welcomeBack") || "Welcome Back!" : t("registrationSuccessful")}
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4 }}>
              {t("reportToReception") || "Your reservation is confirmed. Please present your ID document at the reception desk."}
            </Typography>

            <Box sx={{ backgroundColor: "#fcf9f2", p: 3, borderRadius: 2, border: "1px solid #ebe8e1", textAlign: "left", mb: 4 }}>
              <Stack spacing={1.5}>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">{t("guest")}:</Typography>
                  <Typography variant="body2" fontWeight={600}>{receipt.guestName}</Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">{t("document")}:</Typography>
                  <Typography variant="body2" fontWeight={600}>{receipt.documentType} ({receipt.documentNumber})</Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">{t("room")}:</Typography>
                  <Typography variant="body2" fontWeight={700} color="primary.main">Room {receipt.roomNumber}</Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">{t("checkInDate")}:</Typography>
                  <Typography variant="body2" fontWeight={600}>{formatDate(receipt.checkIn)}</Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">{t("checkOutDate")}:</Typography>
                  <Typography variant="body2" fontWeight={600}>{formatDate(receipt.expectedCheckOut)}</Typography>
                </Box>
              </Stack>
            </Box>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
              <Button variant="outlined" startIcon={<PrintIcon />} onClick={() => window.print()}>
                {t("printReceipt") || "Print Confirmation"}
              </Button>
              <Button variant="contained" startIcon={<RefreshIcon />} onClick={() => setReceipt(null)}>
                {t("registerAnother") || "Register Another Guest"}
              </Button>
            </Stack>
          </CardContent>
        </Card>
      ) : (
        <Card variant="elevation" sx={{ p: { xs: 3, sm: 4 } }}>
          <CardContent>
            {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
            {roomFetchError && (
              <Alert
                severity="warning"
                sx={{ mb: 3 }}
                action={
                  <Button color="inherit" size="small" onClick={fetchRooms}>
                    {t("retry") || "Retry"}
                  </Button>
                }
              >
                {t("roomLoadFailed") || "Could not load rooms. Please check your connection."}
              </Alert>
            )}

            <Box component="form" onSubmit={onSubmit}>
              <Stack spacing={3}>
                <Typography variant="h6" fontWeight={600} color="text.primary" sx={{ mb: 1, pb: 1, borderBottom: "1px solid #ebe8e1" }}>
                  {t("personalInformation")}
                </Typography>

                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <TextField
                    label={t("firstName")}
                    value={form.firstName}
                    onChange={(e) => update("firstName", e.target.value)}
                    required
                    fullWidth
                    autoComplete="given-name"
                  />
                  <TextField
                    label={t("lastName")}
                    value={form.lastName}
                    onChange={(e) => update("lastName", e.target.value)}
                    required
                    fullWidth
                    autoComplete="family-name"
                  />
                </Stack>

                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <TextField
                    label={t("dateOfBirth")}
                    type="date"
                    value={form.dateOfBirth}
                    onChange={(e) => update("dateOfBirth", e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    autoComplete="bday"
                  />
                  <TextField
                    label={t("placeOfBirth")}
                    value={form.placeOfBirth}
                    onChange={(e) => update("placeOfBirth", e.target.value)}
                    fullWidth
                  />
                </Stack>

                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <TextField
                    label={t("nationality")}
                    value={form.nationality}
                    onChange={(e) => update("nationality", e.target.value)}
                    fullWidth
                    autoComplete="country-name"
                  />
                  <TextField
                    label={t("phone")}
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    fullWidth
                    autoComplete="tel"
                    type="tel"
                  />
                </Stack>

                <TextField
                  label={t("address")}
                  value={form.address}
                  onChange={(e) => update("address", e.target.value)}
                  fullWidth
                  autoComplete="street-address"
                />

                <Typography variant="h6" fontWeight={600} color="text.primary" sx={{ mt: 2, mb: 1, pb: 1, borderBottom: "1px solid #ebe8e1" }}>
                  {t("identityDocument")}
                </Typography>

                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <TextField
                    select
                    label={t("documentType")}
                    value={form.documentType}
                    onChange={(e) => update("documentType", e.target.value)}
                    fullWidth
                  >
                    {documentTypes.map((dt) => (
                      <MenuItem key={dt} value={dt}>
                        {tEnum.documentType(dt)}
                      </MenuItem>
                    ))}
                  </TextField>
                  <TextField
                    label={t("documentNumber")}
                    value={form.documentNumber}
                    onChange={(e) => update("documentNumber", e.target.value)}
                    required
                    fullWidth
                  />
                </Stack>

                <Box>
                  <Typography variant="body2" color="text.secondary" mb={1}>
                    {t("documentPhotoOptional")}
                  </Typography>
                  <Box
                    component="label"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (e.dataTransfer.files?.[0]) handleFileSelect(e.dataTransfer.files[0]);
                    }}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 2,
                      padding: "16px",
                      border: "2px dashed #dcdad3",
                      borderRadius: 2,
                      backgroundColor: file ? "#fffcf8" : "#fcf9f2",
                      cursor: "pointer",
                      transition: "all 0.15s ease",
                      "&:hover": {
                        borderColor: "#6f331a",
                        backgroundColor: "#fffcf8",
                      },
                    }}
                  >
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) => handleFileSelect(e.target.files?.[0] ?? null)}
                      style={{ display: "none" }}
                      id="document-upload"
                    />
                    <Box display="flex" alignItems="center" gap={1.5}>
                      <AttachFileIcon sx={{ color: file ? "#6f331a" : "#53433d" }} />
                      <Typography variant="body2" color={file ? "primary.main" : "text.secondary"}>
                        {file ? file.name : t("chooseFileOrDrag")}
                      </Typography>
                    </Box>
                    {previewUrl && (
                      <Box display="flex" alignItems="center" gap={1}>
                        <Box
                          component="img"
                          src={previewUrl}
                          alt="Document Preview"
                          sx={{ width: 44, height: 44, borderRadius: 1, objectFit: "cover" }}
                        />
                        <Button
                          size="small"
                          color="error"
                          onClick={(e) => {
                            e.preventDefault();
                            handleFileSelect(null);
                          }}
                        >
                          <DeleteIcon fontSize="small" />
                        </Button>
                      </Box>
                    )}
                  </Box>
                </Box>

                <Typography variant="h6" fontWeight={600} color="text.primary" sx={{ mt: 2, mb: 1, pb: 1, borderBottom: "1px solid #ebe8e1" }}>
                  {t("stayDetails")}
                </Typography>

                <TextField
                  select
                  label={t("availableRoom")}
                  value={form.roomId}
                  onChange={(e) => update("roomId", e.target.value)}
                  required
                  fullWidth
                  error={availableRooms.length === 0}
                  helperText={availableRooms.length === 0 ? t("noRoomsAvailable") : undefined}
                >
                  {availableRooms.map((r) => (
                    <MenuItem key={r._id} value={r._id}>
                      {t("roomOption", { roomNumber: r.roomNumber, type: tEnum.roomType(r.type), capacity: r.capacity })}
                    </MenuItem>
                  ))}
                </TextField>

                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <TextField
                    label={t("checkIn")}
                    type="date"
                    value={form.checkIn}
                    onChange={(e) => update("checkIn", e.target.value)}
                    required
                    InputLabelProps={{ shrink: true }}
                    inputProps={{ min: today }}
                    fullWidth
                  />
                  <TextField
                    label={t("expectedCheckOut")}
                    type="date"
                    value={form.expectedCheckOut}
                    onChange={(e) => update("expectedCheckOut", e.target.value)}
                    required
                    InputLabelProps={{ shrink: true }}
                    inputProps={{ min: form.checkIn || today }}
                    fullWidth
                  />
                </Stack>

                <TextField
                  label={t("notes")}
                  value={form.notes}
                  onChange={(e) => update("notes", e.target.value)}
                  multiline
                  minRows={2}
                  fullWidth
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading || availableRooms.length === 0}
                  sx={{ mt: 1, py: 1.5, width: "100%" }}
                  startIcon={<HotelIcon />}
                >
                  {loading ? t("submitting") : t("submitRegistration")}
                </Button>

                <Typography variant="caption" color="text.secondary" display="block" textAlign="center">
                  {t("returningClientNote")}
                </Typography>
              </Stack>
            </Box>
          </CardContent>
        </Card>
      )}
    </Container>
  );
}