"use client";
import { useEffect, useState } from "react";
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
import InputAdornment from "@mui/material/InputAdornment";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import HotelIcon from "@mui/icons-material/Hotel";
import { API_URL, ApiError } from "@/lib/api";
import type { Room } from "@/types";
import { useT } from "@/hooks/useLocale";

const documentTypes = ["NATIONAL_ID", "PASSPORT", "DRIVING_LICENSE", "RESIDENCE_CARD", "OTHER"] as const;

export default function RegisterPage() {
  const { t, tEnum } = useT();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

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
    checkIn: "",
    expectedCheckOut: "",
    notes: "",
  });

  useEffect(() => {
    fetch(`${API_URL}/rooms?limit=100`)
      .then((r) => r.json())
      .then((j) => setRooms(j.data ?? []))
      .catch(() => {});
  }, []);

  function update(k: string, v: string) {
    setForm((s) => ({ ...s, [k]: v }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      const fd = new FormData();
      for (const [k, v] of Object.entries(form)) if (v) fd.set(k, v);
      if (file) fd.set("documentImage", file);
      const res = await fetch(`${API_URL}/registration`, { method: "POST", body: fd });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new ApiError(body.message ?? t("registrationFailed"), res.status, body);
      setSuccess(body.message ?? t("registrationSuccessful"));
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
        checkIn: "",
        expectedCheckOut: "",
        notes: "",
      });
      setFile(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : t("registrationFailed"));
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

      <Card variant="elevation" sx={{ p: { xs: 3, sm: 4 } }}>
        <CardContent>
          {success && <Alert severity="success" sx={{ mb: 3 }}>{success}</Alert>}
          {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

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
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    padding: "12px 16px",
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
                    onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                    style={{ display: "none" }}
                    id="document-upload"
                  />
                  <AttachFileIcon sx={{ color: file ? "#6f331a" : "#53433d" }} />
                  <Typography variant="body2" color={file ? "primary.main" : "text.secondary"}>
                    {file ? file.name : t("chooseFileOrDrag")}
                  </Typography>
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
                  fullWidth
                />
                <TextField
                  label={t("expectedCheckOut")}
                  type="date"
                  value={form.expectedCheckOut}
                  onChange={(e) => update("expectedCheckOut", e.target.value)}
                  required
                  InputLabelProps={{ shrink: true }}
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
    </Container>
  );
}