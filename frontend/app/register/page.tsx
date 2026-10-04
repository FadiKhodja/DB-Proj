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
import { API_URL, ApiError } from "../../lib/api";
import type { Room } from "../../types";

const documentTypes = ["NATIONAL_ID", "PASSPORT", "DRIVING_LICENSE", "RESIDENCE_CARD", "OTHER"] as const;

export default function RegisterPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    firstName: "", lastName: "", dateOfBirth: "", placeOfBirth: "", nationality: "",
    phone: "", address: "", documentType: "NATIONAL_ID", documentNumber: "",
    roomId: "", checkIn: "", expectedCheckOut: "", notes: "",
  });

  useEffect(() => {
    fetch(`${API_URL}/rooms?limit=100`).then((r) => r.json()).then((j) => setRooms(j.data ?? [])).catch(() => {});
  }, []);

  function update(k: string, v: string) { setForm((s) => ({ ...s, [k]: v })); }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null); setSuccess(null); setLoading(true);
    try {
      const fd = new FormData();
      for (const [k, v] of Object.entries(form)) if (v) fd.set(k, v);
      if (file) fd.set("documentImage", file);
      const res = await fetch(`${API_URL}/registration`, { method: "POST", body: fd });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new ApiError(body.message ?? "Registration failed", res.status, body);
      setSuccess(body.message ?? "Registration successful!");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally { setLoading(false); }
  }

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Card>
        <CardContent sx={{ p: { xs: 2, sm: 4 } }}>
          <Typography variant="h5" fontWeight={700} gutterBottom>Client Registration</Typography>
          <Typography variant="body2" color="text.secondary" mb={3}>M&apos;Sila Motel — mobile-friendly registration</Typography>
          {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={onSubmit}>
            <Stack spacing={2}>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField label="First name" value={form.firstName} onChange={(e) => update("firstName", e.target.value)} required fullWidth />
                <TextField label="Last name" value={form.lastName} onChange={(e) => update("lastName", e.target.value)} required fullWidth />
              </Stack>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField label="Date of birth" type="date" value={form.dateOfBirth} onChange={(e) => update("dateOfBirth", e.target.value)} InputLabelProps={{ shrink: true }} fullWidth />
                <TextField label="Place of birth" value={form.placeOfBirth} onChange={(e) => update("placeOfBirth", e.target.value)} fullWidth />
              </Stack>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField label="Nationality" value={form.nationality} onChange={(e) => update("nationality", e.target.value)} fullWidth />
                <TextField label="Phone" value={form.phone} onChange={(e) => update("phone", e.target.value)} fullWidth />
              </Stack>
              <TextField label="Address" value={form.address} onChange={(e) => update("address", e.target.value)} fullWidth />
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField select label="Document type" value={form.documentType} onChange={(e) => update("documentType", e.target.value)} fullWidth>
                  {documentTypes.map((t) => <MenuItem key={t} value={t}>{t.replace(/_/g, " ")}</MenuItem>)}
                </TextField>
                <TextField label="Document number" value={form.documentNumber} onChange={(e) => update("documentNumber", e.target.value)} required fullWidth />
              </Stack>
              <Box>
                <Typography variant="body2" color="text.secondary" mb={1}>Document photo (optional, JPEG/PNG/WebP, max 5MB)</Typography>
                <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
              </Box>
              <TextField select label="Room" value={form.roomId} onChange={(e) => update("roomId", e.target.value)} required fullWidth>
                {rooms.filter((r) => r.status === "AVAILABLE").map((r) => <MenuItem key={r._id} value={r._id}>Room {r.roomNumber} — {r.type}</MenuItem>)}
              </TextField>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField label="Check-in" type="date" value={form.checkIn} onChange={(e) => update("checkIn", e.target.value)} required InputLabelProps={{ shrink: true }} fullWidth />
                <TextField label="Expected check-out" type="date" value={form.expectedCheckOut} onChange={(e) => update("expectedCheckOut", e.target.value)} required InputLabelProps={{ shrink: true }} fullWidth />
              </Stack>
              <TextField label="Notes" value={form.notes} onChange={(e) => update("notes", e.target.value)} multiline minRows={2} fullWidth />
              <Button type="submit" variant="contained" size="large" disabled={loading}>
                {loading ? "Submitting…" : "Submit registration"}
              </Button>
              <Typography variant="caption" color="text.secondary">Returning clients are detected by document number — no duplicate record will be created.</Typography>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
