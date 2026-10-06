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
import DeleteIcon from "@mui/icons-material/Delete";

import { API_URL, ApiError } from "@/lib/api";
import { getErrorMessage } from "@/lib/errorCodes";
import type { Room, Client, Stay, MaritalStatus } from "@/types";
import { useT } from "@/hooks/useLocale";
import TravelerCardReceipt from "@/components/organisms/TravelerCardReceipt";

const documentTypes = ["NATIONAL_ID", "PASSPORT", "DRIVING_LICENSE", "RESIDENCE_CARD", "OTHER"] as const;
const maritalStatuses: MaritalStatus[] = ["SINGLE", "MARRIED", "DIVORCED", "WIDOWED"];

interface SuccessData {
  client: Client;
  stay: Partial<Stay>;
  roomNumber: string;
}

export default function RegisterPage() {
  const { t, tEnum } = useT();
  const searchParams = useSearchParams();
  const roomTypeParam = searchParams.get("roomType");

  const [rooms, setRooms] = useState<Room[]>([]);
  
  // Document photo state (Mandatory)
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Family book photo state (Mandatory when Married)
  const [familyBookFile, setFamilyBookFile] = useState<File | null>(null);
  const [familyBookPreviewUrl, setFamilyBookPreviewUrl] = useState<string | null>(null);

  const [successData, setSuccessData] = useState<SuccessData | null>(null);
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
    wilaya: "",
    commune: "",
    profession: "",
    maritalStatus: "SINGLE" as MaritalStatus,
    familyBookNumber: "",
    documentType: "NATIONAL_ID",
    documentNumber: "",
    documentIssueDate: "",
    documentIssuePlace: "",
    childrenUnder15: "",
    visaNumber: "",
    entryDateToAlgeria: "",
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

  function handleFamilyBookFileSelect(selectedFile: File | null) {
    if (familyBookPreviewUrl) URL.revokeObjectURL(familyBookPreviewUrl);
    setFamilyBookFile(selectedFile);
    if (selectedFile && selectedFile.type.startsWith("image/")) {
      setFamilyBookPreviewUrl(URL.createObjectURL(selectedFile));
    } else {
      setFamilyBookPreviewUrl(null);
    }
  }

  function update(k: string, v: string) {
    setForm((s) => ({ ...s, [k]: v }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessData(null);

    // Validation checks
    if (!file) {
      setError(t("documentPhotoRequired") || "صورة وثيقة الهوية إجبارية (Document photo is required)");
      return;
    }

    if (form.maritalStatus === "MARRIED") {
      if (!familyBookFile) {
        setError(t("familyBookRequired") || "صورة الدفتر العائلي إجبارية للمتزوجين");
        return;
      }
      if (!form.familyBookNumber.trim()) {
        setError("رقم وتاريخ الدفتر العائلي مطلوب عند اختيار حالة متزوج");
        return;
      }
    }

    if (form.checkIn && form.expectedCheckOut && new Date(form.expectedCheckOut) <= new Date(form.checkIn)) {
      setError(t("errors.invalidDates") || "تاريخ المغادرة يجب أن يكون بعد تاريخ الوصول");
      return;
    }

    setLoading(true);
    try {
      const fd = new FormData();
      for (const [k, v] of Object.entries(form)) if (v) fd.set(k, v);
      
      fd.set("documentImage", file);
      if (familyBookFile) {
        fd.set("familyBookImage", familyBookFile);
      }

      const res = await fetch(`${API_URL}/registration`, { method: "POST", body: fd });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new ApiError(body.message ?? t("registrationFailed"), res.status, body);

      const selectedRoom = rooms.find((r) => r._id === form.roomId);

      setSuccessData({
        client: body.client,
        stay: body.stay,
        roomNumber: selectedRoom ? selectedRoom.roomNumber : "-",
      });

      // Reset form
      setForm({
        firstName: "",
        lastName: "",
        dateOfBirth: "",
        placeOfBirth: "",
        nationality: "",
        phone: "",
        address: "",
        wilaya: "",
        commune: "",
        profession: "",
        maritalStatus: "SINGLE",
        familyBookNumber: "",
        documentType: "NATIONAL_ID",
        documentNumber: "",
        documentIssueDate: "",
        documentIssuePlace: "",
        childrenUnder15: "",
        visaNumber: "",
        entryDateToAlgeria: "",
        roomId: "",
        checkIn: today,
        expectedCheckOut: tomorrow,
        notes: "",
      });
      handleFileSelect(null);
      handleFamilyBookFileSelect(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, t));
    } finally {
      setLoading(false);
    }
  }

  const availableRooms = rooms.filter((r) => r.status === "AVAILABLE");

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, sm: 5 } }}>
      <Box textAlign="center" mb={4}>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 56,
            height: 56,
            borderRadius: 3,
            background: "linear-gradient(135deg, #6f331a 0%, #8c4a2f 100%)",
            mb: 2,
            boxShadow: "0 6px 16px rgba(111,51,26,0.25)",
          }}
        >
          <HotelIcon sx={{ fontSize: 28, color: "#fff" }} />
        </Box>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          {t("registration")}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {t("mobileFriendlyCheckIn")}
        </Typography>
      </Box>

      {/* RENDER PRINTABLE RECEIPT CARD MODAL ON SUCCESS */}
      {successData && (
        <TravelerCardReceipt
          client={successData.client}
          stay={successData.stay}
          roomNumber={successData.roomNumber}
          onClose={() => setSuccessData(null)}
        />
      )}

      <Card variant="elevation" sx={{ p: { xs: 3, sm: 4 }, borderRadius: 3 }}>
        <CardContent>
          {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
          {roomFetchError && (
            <Alert
              severity="warning"
              sx={{ mb: 3 }}
              action={
                <Button color="inherit" size="small" onClick={fetchRooms}>
                  {t("retry") || "إعادة المحاولة"}
                </Button>
              }
            >
              {t("roomLoadFailed") || "تعذر تحميل الغرف. يرجى التحقق من الاتصال."}
            </Alert>
          )}

          <Box component="form" onSubmit={onSubmit}>
            <Stack spacing={3}>
              {/* SECTION: PERSONAL INFORMATION */}
              <Typography variant="h6" fontWeight={600} color="text.primary" sx={{ pb: 1, borderBottom: "1px solid #ebe8e1" }}>
                {t("personalInformation")}
              </Typography>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label={t("lastName")}
                  value={form.lastName}
                  onChange={(e) => update("lastName", e.target.value)}
                  required
                  fullWidth
                  autoComplete="family-name"
                />
                <TextField
                  label={t("firstName")}
                  value={form.firstName}
                  onChange={(e) => update("firstName", e.target.value)}
                  required
                  fullWidth
                  autoComplete="given-name"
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
                  label={t("wilaya")}
                  value={form.wilaya}
                  onChange={(e) => update("wilaya", e.target.value)}
                  fullWidth
                  placeholder="المسيلة، الجزائر، إلخ."
                />
                <TextField
                  label={t("commune")}
                  value={form.commune}
                  onChange={(e) => update("commune", e.target.value)}
                  fullWidth
                />
              </Stack>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label={t("profession")}
                  value={form.profession}
                  onChange={(e) => update("profession", e.target.value)}
                  fullWidth
                />
                <TextField
                  label={t("nationality")}
                  value={form.nationality}
                  onChange={(e) => update("nationality", e.target.value)}
                  fullWidth
                  placeholder="الجزائرية"
                />
              </Stack>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label={t("phone")}
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  fullWidth
                  type="tel"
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
                label={t("address")}
                value={form.address}
                onChange={(e) => update("address", e.target.value)}
                fullWidth
              />

              {/* MARITAL CONDITIONAL: FAMILY BOOK */}
              {form.maritalStatus === "MARRIED" && (
                <Box className="bg-amber-50/50 p-4 rounded-xl border border-amber-200/80 space-y-3">
                  <Typography variant="subtitle2" fontWeight={700} className="text-amber-950 flex items-center gap-1.5">
                    <span>📖</span>
                    <span>بيانات وثائق النزيل المتزوج (مطلوبة)</span>
                  </Typography>

                  <TextField
                    label={t("familyBookNumber")}
                    value={form.familyBookNumber}
                    onChange={(e) => update("familyBookNumber", e.target.value)}
                    required
                    fullWidth
                    placeholder={t("familyBookNumberPlaceholder")}
                    helperText="أدخل رقم الدفتر العائلي وتاريخ الصدور"
                  />

                  <Box>
                    <Typography variant="body2" fontWeight={600} color="error.main" mb={1}>
                      * {t("familyBookImage")}
                    </Typography>
                    <Box
                      component="label"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (e.dataTransfer.files?.[0]) handleFamilyBookFileSelect(e.dataTransfer.files[0]);
                      }}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                        padding: "16px",
                        border: familyBookFile ? "2px solid #059669" : "2px dashed #d97706",
                        borderRadius: 2,
                        backgroundColor: familyBookFile ? "#f0fdf4" : "#fffbeb",
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => handleFamilyBookFileSelect(e.target.files?.[0] ?? null)}
                        style={{ display: "none" }}
                      />
                      <Box display="flex" alignItems="center" gap={1.5}>
                        <AttachFileIcon sx={{ color: familyBookFile ? "#059669" : "#d97706" }} />
                        <Typography variant="body2" fontWeight={familyBookFile ? 600 : 400}>
                          {familyBookFile ? familyBookFile.name : t("chooseFileOrDrag")}
                        </Typography>
                      </Box>
                      {familyBookPreviewUrl && (
                        <Box display="flex" alignItems="center" gap={1}>
                          <Box
                            component="img"
                            src={familyBookPreviewUrl}
                            alt="Family Book Preview"
                            sx={{ width: 48, height: 48, borderRadius: 1, objectFit: "cover" }}
                          />
                          <Button
                            size="small"
                            color="error"
                            onClick={(e) => {
                              e.preventDefault();
                              handleFamilyBookFileSelect(null);
                            }}
                          >
                            <DeleteIcon fontSize="small" />
                          </Button>
                        </Box>
                      )}
                    </Box>
                  </Box>
                </Box>
              )}

              {/* SECTION: IDENTITY DOCUMENT */}
              <Typography variant="h6" fontWeight={600} color="text.primary" sx={{ mt: 2, pb: 1, borderBottom: "1px solid #ebe8e1" }}>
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

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label={t("documentIssueDate")}
                  type="date"
                  value={form.documentIssueDate}
                  onChange={(e) => update("documentIssueDate", e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                />
                <TextField
                  label={t("documentIssuePlace")}
                  value={form.documentIssuePlace}
                  onChange={(e) => update("documentIssuePlace", e.target.value)}
                  fullWidth
                />
              </Stack>

              {/* MANDATORY DOCUMENT PHOTO UPLOAD */}
              <Box>
                <Typography variant="body2" fontWeight={600} color="error.main" mb={1}>
                  * {t("documentPhotoRequired") || "صورة وثيقة الهوية (إجباري)"}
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
                    transition: "all 0.15s ease",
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
                        alt="Document Preview"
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
              </Box>

              {/* SECTION: STAY DETAILS */}
              <Typography variant="h6" fontWeight={600} color="text.primary" sx={{ mt: 2, pb: 1, borderBottom: "1px solid #ebe8e1" }}>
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
                label={t("childrenUnder15")}
                value={form.childrenUnder15}
                onChange={(e) => update("childrenUnder15", e.target.value)}
                placeholder={t("childrenUnder15Placeholder")}
                fullWidth
              />

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label={t("visaNumber")}
                  value={form.visaNumber}
                  onChange={(e) => update("visaNumber", e.target.value)}
                  fullWidth
                />
                <TextField
                  label={t("entryDateToAlgeria")}
                  type="date"
                  value={form.entryDateToAlgeria}
                  onChange={(e) => update("entryDateToAlgeria", e.target.value)}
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
                sx={{ mt: 1, py: 1.5, width: "100%", borderRadius: 2 }}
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