"use client";

import React, { useState, useEffect } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

import { API_URL, ApiError } from "@/lib/api";
import { getErrorMessage } from "@/lib/errorCodes";
import type { Room, Client, Stay, MaritalStatus } from "@/types";
import { useT } from "@/hooks/useLocale";

interface AddForeignClientModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (client: Client, stay: Partial<Stay>, roomNumber: string) => void;
}

const maritalStatuses: MaritalStatus[] = ["SINGLE", "MARRIED", "DIVORCED", "WIDOWED"];

export const AddForeignClientModal: React.FC<AddForeignClientModalProps> = ({
  open,
  onClose,
  onSuccess,
}) => {
  const { t } = useT();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    placeOfBirth: "",
    nationality: "",
    profession: "",
    phone: "",
    maritalStatus: "SINGLE" as MaritalStatus,
    foreignAddress: "",
    entryPointToAlgeria: "",
    entryDateToAlgeria: today,
    documentType: "PASSPORT",
    documentNumber: "",
    passportIssueDate: "",
    passportExpiryDate: "",
    passportIssueAuthority: "",
    residenceCardNumber: "",
    residenceCardIssueDate: "",
    residenceCardExpiryDate: "",
    residenceCardAuthority: "",
    visaNumber: "",
    visaIssueDate: "",
    visaExpiryDate: "",
    visaConsulate: "",
    visaValidityPeriod: "",
    visitReason: "",
    visitPlace: "المسيلة",
    roomId: "",
    checkIn: today,
    expectedCheckOut: tomorrow,
    notes: "",
  });

  useEffect(() => {
    if (open) {
      fetch(`${API_URL}/rooms?limit=100`)
        .then((r) => r.json())
        .then((j) => {
          const available = (j.data ?? []).filter((r: Room) => r.status === "AVAILABLE");
          setRooms(available);
          if (available.length > 0) setForm((s) => ({ ...s, roomId: available[0]._id }));
        })
        .catch(() => {});
    }
  }, [open]);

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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!file) {
      setError(t("documentPhotoRequired") || "صورة جواز السفر / الوثيقة إجبارية");
      return;
    }

    if (form.checkIn && form.expectedCheckOut && new Date(form.expectedCheckOut) <= new Date(form.checkIn)) {
      setError(t("errors.invalidDates") || "تاريخ المغادرة يجب أن يكون بعد تاريخ الوصول");
      return;
    }

    setLoading(true);
    try {
      const fd = new FormData();
      fd.set("isForeign", "true");
      for (const [k, v] of Object.entries(form)) if (v) fd.set(k, v);
      fd.set("documentImage", file);

      const res = await fetch(`${API_URL}/registration`, { method: "POST", body: fd });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new ApiError(body.message ?? t("registrationFailed"), res.status, body);

      const selectedRoom = rooms.find((r) => r._id === form.roomId);

      onSuccess(body.client, body.stay, selectedRoom ? selectedRoom.roomNumber : "—");
      onClose();
    } catch (err: unknown) {
      setError(getErrorMessage(err, t));
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle className="bg-slate-900 text-white font-bold flex items-center justify-between">
        <div className="flex items-center gap-2">
          <PersonAddIcon />
          <span>{t("foreignClientTitle") || "تسجيل نزيل أجنبي — FICHE ETRANGER"}</span>
        </div>
        <Button onClick={onClose} color="inherit" size="small">
          إلغاء
        </Button>
      </DialogTitle>

      <Box component="form" onSubmit={handleSubmit}>
        <DialogContent dividers className="space-y-6">
          {error && <Alert severity="error">{error}</Alert>}

          {/* SECTION 1: PERSONAL INFORMATION */}
          <div>
            <Typography variant="subtitle1" fontWeight={700} color="primary" gutterBottom className="border-b pb-1">
              1. المعلومات الشخصية للنزيل الأجنبي (Nom & Prénom)
            </Typography>
            <Stack spacing={2} className="mt-2">
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label={t("lastName") + " (Nom)"}
                  value={form.lastName}
                  onChange={(e) => update("lastName", e.target.value)}
                  required
                  fullWidth
                />
                <TextField
                  label={t("firstName") + " (Prénom)"}
                  value={form.firstName}
                  onChange={(e) => update("firstName", e.target.value)}
                  required
                  fullWidth
                />
              </Stack>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label={t("dateOfBirth") + " (Né le)"}
                  type="date"
                  value={form.dateOfBirth}
                  onChange={(e) => update("dateOfBirth", e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                />
                <TextField
                  label={t("placeOfBirth") + " (Lieu de naissance)"}
                  value={form.placeOfBirth}
                  onChange={(e) => update("placeOfBirth", e.target.value)}
                  fullWidth
                />
              </Stack>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label={t("nationality") + " (Nationalité)"}
                  value={form.nationality}
                  onChange={(e) => update("nationality", e.target.value)}
                  required
                  fullWidth
                  placeholder="سورية، فرنسية، تونسية..."
                />
                <TextField
                  label={t("profession") + " (Profession)"}
                  value={form.profession}
                  onChange={(e) => update("profession", e.target.value)}
                  fullWidth
                />
              </Stack>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label={t("phone")}
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  fullWidth
                />
                <TextField
                  select
                  label={t("maritalStatus")}
                  value={form.maritalStatus}
                  onChange={(e) => update("maritalStatus", e.target.value)}
                  fullWidth
                >
                  {maritalStatuses.map((ms) => (
                    <MenuItem key={ms} value={ms}>
                      {ms === "SINGLE"
                        ? t("maritalStatusSingle")
                        : ms === "MARRIED"
                        ? t("maritalStatusMarried")
                        : ms === "DIVORCED"
                        ? t("maritalStatusDivorced")
                        : t("maritalStatusWidowed")}
                    </MenuItem>
                  ))}
                </TextField>
              </Stack>
              <TextField
                label={t("foreignAddress") + " (Domicile à l'étranger)"}
                value={form.foreignAddress}
                onChange={(e) => update("foreignAddress", e.target.value)}
                fullWidth
                placeholder="عنوان إقامة الأجنبي ببلده الأصلي"
              />
            </Stack>
          </div>

          {/* SECTION 2: PASSPORT / TRAVEL DOCUMENT */}
          <div>
            <Typography variant="subtitle1" fontWeight={700} color="primary" gutterBottom className="border-b pb-1">
              2. جواز السفر (Titre de voyage / Passeport)
            </Typography>
            <Stack spacing={2} className="mt-2">
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label="رقم جواز السفر (Passeport N°)"
                  value={form.documentNumber}
                  onChange={(e) => update("documentNumber", e.target.value)}
                  required
                  fullWidth
                />
                <TextField
                  label={t("passportIssueAuthority") + " (Autorisé par)"}
                  value={form.passportIssueAuthority}
                  onChange={(e) => update("passportIssueAuthority", e.target.value)}
                  fullWidth
                  placeholder="مثال: السفارة بالجزائر"
                />
              </Stack>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label={t("passportIssueDate") + " (Délivré le)"}
                  type="date"
                  value={form.passportIssueDate}
                  onChange={(e) => update("passportIssueDate", e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                />
                <TextField
                  label={t("passportExpiryDate") + " (Expiration le)"}
                  type="date"
                  value={form.passportExpiryDate}
                  onChange={(e) => update("passportExpiryDate", e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                />
              </Stack>
            </Stack>
          </div>

          {/* SECTION 3: CARTE DE SEJOUR */}
          <div>
            <Typography variant="subtitle1" fontWeight={700} color="primary" gutterBottom className="border-b pb-1">
              3. بطاقة المقيم (Carte de séjour) — إن وجدت
            </Typography>
            <Stack spacing={2} className="mt-2">
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label={t("residenceCardNumber") + " (N° / Année)"}
                  value={form.residenceCardNumber}
                  onChange={(e) => update("residenceCardNumber", e.target.value)}
                  fullWidth
                  placeholder="44/2021"
                />
                <TextField
                  label={t("residenceCardAuthority") + " (Chemin exportation)"}
                  value={form.residenceCardAuthority}
                  onChange={(e) => update("residenceCardAuthority", e.target.value)}
                  fullWidth
                  placeholder="ولاية المسيلة"
                />
              </Stack>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label={t("residenceCardIssueDate") + " (Délivrée le)"}
                  type="date"
                  value={form.residenceCardIssueDate}
                  onChange={(e) => update("residenceCardIssueDate", e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                />
                <TextField
                  label={t("residenceCardExpiryDate") + " (Fin de vie)"}
                  type="date"
                  value={form.residenceCardExpiryDate}
                  onChange={(e) => update("residenceCardExpiryDate", e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                />
              </Stack>
            </Stack>
          </div>

          {/* SECTION 4: VISA */}
          <div>
            <Typography variant="subtitle1" fontWeight={700} color="primary" gutterBottom className="border-b pb-1">
              4. بيانات التأشيرة (Visa)
            </Typography>
            <Stack spacing={2} className="mt-2">
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label={t("visaNumber") + " (Visa N°)"}
                  value={form.visaNumber}
                  onChange={(e) => update("visaNumber", e.target.value)}
                  fullWidth
                />
                <TextField
                  label={t("visaConsulate") + " (Consulat à)"}
                  value={form.visaConsulate}
                  onChange={(e) => update("visaConsulate", e.target.value)}
                  fullWidth
                />
              </Stack>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label={t("visaIssueDate") + " (Date de sortie)"}
                  type="date"
                  value={form.visaIssueDate}
                  onChange={(e) => update("visaIssueDate", e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                />
                <TextField
                  label={t("visaExpiryDate") + " (Visa Expiration)"}
                  type="date"
                  value={form.visaExpiryDate}
                  onChange={(e) => update("visaExpiryDate", e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                />
                <TextField
                  label={t("visaValidityPeriod") + " (Valable jusqu'au)"}
                  value={form.visaValidityPeriod}
                  onChange={(e) => update("visaValidityPeriod", e.target.value)}
                  fullWidth
                />
              </Stack>
            </Stack>
          </div>

          {/* SECTION 5: ENTRY & VISIT */}
          <div>
            <Typography variant="subtitle1" fontWeight={700} color="primary" gutterBottom className="border-b pb-1">
              5. بيانات الدخول والزيارة (Entrée & Visite)
            </Typography>
            <Stack spacing={2} className="mt-2">
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label={t("entryDateToAlgeria") + " (Date d'entrée)"}
                  type="date"
                  value={form.entryDateToAlgeria}
                  onChange={(e) => update("entryDateToAlgeria", e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                />
                <TextField
                  label={t("entryPointToAlgeria") + " (Point d'entrée)"}
                  value={form.entryPointToAlgeria}
                  onChange={(e) => update("entryPointToAlgeria", e.target.value)}
                  fullWidth
                  placeholder="مطار هواري بومدين / المسيلة..."
                />
              </Stack>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label={t("visitReason") + " (Visite pour)"}
                  value={form.visitReason}
                  onChange={(e) => update("visitReason", e.target.value)}
                  fullWidth
                  placeholder="عمل / سياحة / زيارة عائلية..."
                />
                <TextField
                  label={t("visitPlace") + " (Lieu de visite)"}
                  value={form.visitPlace}
                  onChange={(e) => update("visitPlace", e.target.value)}
                  fullWidth
                  placeholder="بلدية المسيلة..."
                />
              </Stack>
            </Stack>
          </div>

          {/* DOCUMENT UPLOAD */}
          <div>
            <Typography variant="body2" fontWeight={600} color="error.main" mb={1}>
              * {t("documentPhotoRequired") || "صورة جواز السفر / الوثيقة (إجباري)"}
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
                border: file ? "2px solid #059669" : "2px dashed #b91c1c",
                borderRadius: 2,
                backgroundColor: file ? "#f0fdf4" : "#fef2f2",
                cursor: "pointer",
              }}
            >
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => handleFileSelect(e.target.files?.[0] ?? null)}
                style={{ display: "none" }}
              />
              <Box display="flex" alignItems="center" gap={1.5}>
                <AttachFileIcon sx={{ color: file ? "#059669" : "#b91c1c" }} />
                <Typography variant="body2" fontWeight={file ? 600 : 400}>
                  {file ? file.name : t("chooseFileOrDrag")}
                </Typography>
              </Box>
              {previewUrl && (
                <Box display="flex" alignItems="center" gap={1}>
                  <Box
                    component="img"
                    src={previewUrl}
                    alt="Passport Preview"
                    sx={{ width: 48, height: 48, borderRadius: 1, objectFit: "cover" }}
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
          </div>

          {/* ROOM & STAY SELECTION */}
          <div>
            <Typography variant="subtitle1" fontWeight={700} color="primary" gutterBottom className="border-b pb-1">
              6. حجز الغرفة وتفاصيل الإقامة
            </Typography>
            <Stack spacing={2} className="mt-2">
              <TextField
                select
                label={t("availableRoom")}
                value={form.roomId}
                onChange={(e) => update("roomId", e.target.value)}
                required
                fullWidth
                error={rooms.length === 0}
                helperText={rooms.length === 0 ? t("noRoomsAvailable") : undefined}
              >
                {rooms.map((r) => (
                  <MenuItem key={r._id} value={r._id}>
                    غرفة {r.roomNumber} — سعة {r.capacity}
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
            </Stack>
          </div>
        </DialogContent>

        <DialogActions className="p-4 bg-gray-50">
          <Button onClick={onClose} color="inherit">
            إلغاء
          </Button>
          <Button type="submit" variant="contained" disabled={loading || rooms.length === 0}>
            {loading ? "جاري الحفظ والطباعة..." : "حفظ النزيل وطباعة البطاقة"}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default AddForeignClientModal;
