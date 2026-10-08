"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Alert from "@mui/material/Alert";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import ImageIcon from "@mui/icons-material/Image";
import PhotoIcon from "@mui/icons-material/Photo";
import DeleteIcon from "@mui/icons-material/Delete";
import PrintIcon from "@mui/icons-material/Print";
import { StayStatusBadge } from "@/components/atoms/StatusBadge";
import { useT } from "@/hooks/useLocale";
import type { Client, Stay } from "@/types";
import { apiFetch } from "@/lib/api";
import Link from "next/link";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import TravelerCardReceipt from "@/components/organisms/TravelerCardReceipt";
import ForeignTravelerCardReceipt from "@/components/organisms/ForeignTravelerCardReceipt";

interface ClientDetailData {
  client: Client;
  stays: Stay[];
}

export default function ClientDetailPage() {
  const { t, tEnum, formatDate } = useT();
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [data, setData] = useState<ClientDetailData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [printCardData, setPrintCardData] = useState<{ client: Client; stay?: Stay; roomNumber?: string } | null>(null);

  useEffect(() => {
    apiFetch<ClientDetailData>(`/clients/${id}`)
      .then(setData)
      .catch(() => setError(t("loadFailed")))
      .finally(() => setLoading(false));
  }, [id, t]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await apiFetch(`/clients/${id}`, { method: "DELETE" });
      router.push("/admin/clients");
    } catch {
      setError(t("deleteFailed"));
    } finally {
      setDeleting(false);
      setDeleteDialogOpen(false);
    }
  };

  if (loading) return <Container maxWidth="xl" sx={{ py: 6 }}><Box display="flex" justifyContent="center" py={6}>{t("loading")}</Box></Container>;
  if (error) return <Container maxWidth="xl" sx={{ py: 6 }}><Alert severity="error">{error}</Alert></Container>;
  if (!data) return null;

  const { client, stays } = data;
  const latestStay = stays.length > 0 ? stays[0] : undefined;
  const latestRoomNum = latestStay && typeof latestStay.roomId === "object" ? latestStay.roomId.roomNumber : undefined;

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 4, flexWrap: "wrap", gap: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
          <Button variant="text" startIcon={<ArrowBackIcon />} onClick={() => router.back()} sx={{ mb: 1 }}>
            {t("clients")}
          </Button>
          <Box>
            <Typography variant="h3" gutterBottom>
              {client.firstName} {client.lastName}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {t("footer.registeredOn")}: {formatDate(client.createdAt)}
            </Typography>
          </Box>
        </Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<PrintIcon />}
          onClick={() => setPrintCardData({ client, stay: latestStay, roomNumber: latestRoomNum })}
        >
          {t("printTravelerCard") || "طباعة بطاقة المسافر"}
        </Button>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={7}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="h6" fontWeight={600} color="text.primary" gutterBottom>
                {t("identity")}
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {t("documentTypeLabel")}
                  </Typography>
                  <Chip
                    label={tEnum.documentType(client.documentType)}
                    size="small"
                    variant="outlined"
                    sx={{ fontWeight: 500 }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {t("documentNumberLabel")}
                  </Typography>
                  <Typography variant="body1" color="text.primary" fontWeight={500}>
                    <bdi dir="ltr" className="font-mono">{client.documentNumber}</bdi>
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {t("phoneLabel")}
                  </Typography>
                  <Typography variant="body1" color="text.primary">
                    {client.phone ? <bdi dir="ltr" className="font-mono">{client.phone}</bdi> : t("notProvided")}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {t("addressLabel")}
                  </Typography>
                  <Typography variant="body1" color="text.primary">
                    {client.address ?? t("notProvided")}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {t("nationalityLabel")}
                  </Typography>
                  <Typography variant="body1" color="text.primary">
                    {client.nationality ?? t("notProvided")}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {t("dateOfBirthLabel")}
                  </Typography>
                  <Typography variant="body1" color="text.primary">
                    {client.dateOfBirth ? formatDate(client.dateOfBirth) : t("notProvided")}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {t("placeOfBirthLabel")}
                  </Typography>
                  <Typography variant="body1" color="text.primary">
                    {client.placeOfBirth ?? t("notProvided")}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {client.documentImageUrl && (
            <Card variant="outlined" sx={{ mt: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={600} color="text.primary" gutterBottom>
                  {t("documentPhoto")}
                </Typography>
                <Box
                  onClick={() => setLightboxOpen(true)}
                  sx={{ maxWidth: 400, mx: "auto", cursor: "pointer", transition: "transform 0.2s ease", "&:hover": { transform: "scale(1.02)" } }}
                >
                  <Image
                    src={client.documentImageUrl}
                    alt={t("documentAlt")}
                    width={400}
                    height={300}
                    style={{ width: "100%", height: "auto", borderRadius: 8, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
                  />
                  <Typography variant="caption" color="text.secondary" display="block" textAlign="center" mt={1}>
                    🔍 Click to enlarge
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          )}
        </Grid>

        <Grid item xs={12} lg={5}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="h6" fontWeight={600} color="text.primary" gutterBottom>
                {t("quickStats")}
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Box textAlign="center" py={2}>
                    <Typography variant="h4" fontWeight={700} color="text.primary">
                      {stays.length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {t("totalStays")}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box textAlign="center" py={2}>
                    <Typography variant="h4" fontWeight={700} color="text.primary">
                      {stays.filter((s) => s.status === "ACTIVE").length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {t("activeStaysLabel")}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box textAlign="center" py={2}>
                    <Typography variant="h4" fontWeight={700} color="text.primary">
                      {stays.filter((s) => s.status === "COMPLETED").length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {t("completedStays")}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box textAlign="center" py={2}>
                    <Typography variant="h4" fontWeight={700} color="text.primary">
                      {stays.filter((s) => s.status === "CANCELLED").length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {t("stayStatuses.CANCELLED")}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ mt: 3 }}>
            <CardContent>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Typography variant="h6" fontWeight={600} color="text.primary">
                  {t("stayHistoryWithCount", { count: stays.length })}
                </Typography>
                <Button
                  variant="outlined"
                  color="error"
                  startIcon={<DeleteIcon />}
                  onClick={() => setDeleteDialogOpen(true)}
                  disabled={stays.length > 0}
                >
                  {t("delete")}
                </Button>
              </Box>
              {stays.length === 0 ? (
                <Box textAlign="center" py={4}>
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    {t("noStaysYet")}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {t("guestNoStays")}
                  </Typography>
                </Box>
              ) : (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>{t("room")}</TableCell>
                        <TableCell>{t("checkInLabel")}</TableCell>
                        <TableCell>{t("checkOutLabel")}</TableCell>
                        <TableCell>{t("status")}</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {stays.map((s) => (
                        <TableRow key={s._id} hover>
                          <TableCell>
                            <Typography variant="body2" fontWeight={600} color="text.primary">
                              {typeof s.roomId === "object" ? `${t("room")} ${s.roomId.roomNumber}` : t("room")}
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
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{t("deleteClient")}</DialogTitle>
        <DialogContent>
          <Typography>{t("deleteClientConfirm")}</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>{t("cancel")}</Button>
          <Button variant="contained" color="error" onClick={handleDelete} disabled={deleting}>
            {deleting ? "..." : t("delete")}
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={lightboxOpen} onClose={() => setLightboxOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>{t("documentPhoto")} — {client.firstName} {client.lastName}</span>
          <Button onClick={() => setLightboxOpen(false)}>{t("close") || "Close"}</Button>
        </DialogTitle>
        <DialogContent sx={{ textAlign: "center", p: 2 }}>
          {client.documentImageUrl && (
            <Box
              component="img"
              src={client.documentImageUrl}
              alt={t("documentAlt")}
              sx={{ maxWidth: "100%", maxHeight: "75vh", borderRadius: 2, objectFit: "contain" }}
            />
          )}
        </DialogContent>
      </Dialog>

      {printCardData && (
        printCardData.client.isForeign ? (
          <ForeignTravelerCardReceipt
            client={printCardData.client}
            stay={printCardData.stay}
            roomNumber={printCardData.roomNumber}
            onClose={() => setPrintCardData(null)}
          />
        ) : (
          <TravelerCardReceipt
            client={printCardData.client}
            stay={printCardData.stay}
            roomNumber={printCardData.roomNumber}
            onClose={() => setPrintCardData(null)}
          />
        )
      )}
    </Container>
  );
}