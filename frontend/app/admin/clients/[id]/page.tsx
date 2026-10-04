"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import AdminLayout from "../../../../components/templates/AdminLayout";
import Loading from "../../../../components/atoms/Loading";
import ConfirmDialog from "../../../../components/molecules/ConfirmDialog";
import { useAuthGuard } from "../../../../hooks/useAuthGuard";
import { apiFetch } from "../../../../lib/api";
import type { Client, Stay } from "../../../..//types";
import PersonIcon from "@mui/icons-material/Person";
import BadgeIcon from "@mui/icons-material/Badge";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import FlagIcon from "@mui/icons-material/Flag";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import HotelIcon from "@mui/icons-material/Hotel";

export default function ClientDetailsPage() {
  const ready = useAuthGuard();
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [data, setData] = useState<{ client: Client; stays: Stay[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!ready || !params.id) return;
    apiFetch<{ client: Client; stays: Stay[] }>(`/clients/${params.id}`)
      .then(setData)
      .catch((e: unknown) => setError(e instanceof Error ? e.message : "Failed to load client"));
  }, [ready, params.id]);

  async function onDelete() {
    setDeleting(true);
    try {
      await apiFetch(`/clients/${params.id}`, { method: "DELETE" });
      router.push("/admin/clients");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Delete failed");
    } finally {
      setDeleting(false);
      setConfirmDelete(false);
    }
  }

  if (!ready) return <Loading />;

  return (
    <AdminLayout>
      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      {!data && !error && <Loading />}
      {data && (
        <>
          <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={4} flexWrap="wrap" gap={2}>
            <Box display="flex" alignItems="center" gap={3}>
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 3,
                  background: "linear-gradient(135deg, #6f331a 0%, #8c4a2f 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                }}
              >
                <PersonIcon sx={{ fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="h3" fontWeight={700} gutterBottom>
                  {data.client.firstName} {data.client.lastName}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Registered {new Date(data.client.createdAt).toLocaleDateString()}
                </Typography>
              </Box>
            </Box>
            <Button color="error" variant="outlined" onClick={() => setConfirmDelete(true)} startIcon={<PersonIcon sx={{ fontSize: 18 }} />}>
              Delete
            </Button>
          </Box>

          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} lg={7}>
              <Card variant="elevation">
                <CardContent>
                  <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
                    <Typography variant="h6" fontWeight={600}>
                      Identity
                    </Typography>
                    <Chip
                      label={data.client.documentType.replace(/_/g, " ")}
                      size="small"
                      variant="outlined"
                      sx={{ borderColor: "#dcdad3" }}
                    />
                  </Box>

                  <Stack spacing={2}>
                    <Box display="flex" alignItems="center" gap={3} sx={{ p: 2, backgroundColor: "#fcf9f2", borderRadius: 2 }}>
                      <BadgeIcon sx={{ fontSize: 24, color: "#6f331a" }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">Document Number</Typography>
                        <Typography variant="body1" fontWeight={500} fontFamily="monospace">
                          {data.client.documentNumber}
                        </Typography>
                      </Box>
                    </Box>

                    <Box display="flex" alignItems="center" gap={3} sx={{ p: 2, backgroundColor: "#fcf9f2", borderRadius: 2 }}>
                      <PhoneIcon sx={{ fontSize: 24, color: "#52634a" }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">Phone</Typography>
                        <Typography variant="body1" fontWeight={500}>{data.client.phone ?? "Not provided"}</Typography>
                      </Box>
                    </Box>

                    <Box display="flex" alignItems="center" gap={3} sx={{ p: 2, backgroundColor: "#fcf9f2", borderRadius: 2 }}>
                      <LocationOnIcon sx={{ fontSize: 24, color: "#663a00" }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">Address</Typography>
                        <Typography variant="body1" fontWeight={500}>{data.client.address ?? "Not provided"}</Typography>
                      </Box>
                    </Box>

                    <Box display="flex" alignItems="center" gap={3} sx={{ p: 2, backgroundColor: "#fcf9f2", borderRadius: 2 }}>
                      <FlagIcon sx={{ fontSize: 24, color: "#8c4a2f" }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">Nationality</Typography>
                        <Typography variant="body1" fontWeight={500}>{data.client.nationality ?? "Not provided"}</Typography>
                      </Box>
                    </Box>

                    <Box display="flex" alignItems="center" gap={3} sx={{ p: 2, backgroundColor: "#fcf9f2", borderRadius: 2 }}>
                      <CalendarTodayIcon sx={{ fontSize: 24, color: "#663a00" }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">Date of Birth</Typography>
                        <Typography variant="body1" fontWeight={500}>
                          {data.client.dateOfBirth ? new Date(data.client.dateOfBirth).toLocaleDateString() : "Not provided"}
                        </Typography>
                      </Box>
                    </Box>

                    <Box display="flex" alignItems="center" gap={3} sx={{ p: 2, backgroundColor: "#fcf9f2", borderRadius: 2 }}>
                      <LocationOnIcon sx={{ fontSize: 24, color: "#8c4a2f" }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">Place of Birth</Typography>
                        <Typography variant="body1" fontWeight={500}>{data.client.placeOfBirth ?? "Not provided"}</Typography>
                      </Box>
                    </Box>
                  </Stack>

                  {data.client.documentImageUrl && (
                    <Box mt={3}>
                      <Typography variant="h6" fontWeight={600} gutterBottom>
                        Document Photo
                      </Typography>
                      <Box sx={{ borderRadius: 2, overflow: "hidden", border: "1px solid #ebe8e1", maxWidth: 400 }}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- Cloudinary URL already optimized */}
                        <img
                          src={data.client.documentImageUrl}
                          alt="Document"
                          style={{ width: "100%", height: "auto", display: "block" }}
                        />
                      </Box>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} lg={5}>
              <Card variant="elevation">
                <CardContent>
                  <Typography variant="h6" fontWeight={600} gutterBottom>
                    Quick Stats
                  </Typography>
                  <Stack spacing={2} sx={{ mt: 1 }}>
                    <Box display="flex" alignItems="center" justifyContent="space-between" sx={{ p: 2, backgroundColor: "#fff5f0", borderRadius: 2 }}>
                      <Box display="flex" alignItems="center" gap={2}>
                        <HotelIcon sx={{ color: "#6f331a" }} />
                        <Typography variant="body2" color="text.secondary">Total Stays</Typography>
                      </Box>
                      <Typography variant="h5" fontWeight={700} color="#6f331a">
                        {data.stays.length}
                      </Typography>
                    </Box>
                    <Box display="flex" alignItems="center" justifyContent="space-between" sx={{ p: 2, backgroundColor: "#f0f4ed", borderRadius: 2 }}>
                      <Box display="flex" alignItems="center" gap={2}>
                        <HotelIcon sx={{ color: "#52634a" }} />
                        <Typography variant="body2" color="text.secondary">Active Stays</Typography>
                      </Box>
                      <Typography variant="h5" fontWeight={700} color="#52634a">
                        {data.stays.filter((s) => s.status === "ACTIVE" || s.status === "RESERVED").length}
                      </Typography>
                    </Box>
                    <Box display="flex" alignItems="center" justifyContent="space-between" sx={{ p: 2, backgroundColor: "#fff8f0", borderRadius: 2 }}>
                      <Box display="flex" alignItems="center" gap={2}>
                        <CalendarTodayIcon sx={{ color: "#663a00" }} />
                        <Typography variant="body2" color="text.secondary">Completed</Typography>
                      </Box>
                      <Typography variant="h5" fontWeight={700} color="#663a00">
                        {data.stays.filter((s) => s.status === "COMPLETED").length}
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Card variant="elevation">
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Stay History — {data.stays.length} stay(s)
              </Typography>
              {data.stays.length === 0 ? (
                <Box sx={{ textAlign: "center", py: 6 }}>
                  <HotelIcon sx={{ fontSize: 48, color: "#dcdad3", mb: 2 }} />
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    No stays yet
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    This guest hasn&apos;t stayed at the motel yet.
                  </Typography>
                </Box>
              ) : (
                <Box sx={{ overflowX: "auto" }}>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Room</TableCell>
                        <TableCell>Check-in</TableCell>
                        <TableCell>Check-out</TableCell>
                        <TableCell>Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {data.stays.map((s) => {
                        const room = s.roomId as unknown as { roomNumber?: string } | null;
                        return (
                          <TableRow key={s._id} hover>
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
                                  borderColor:
                                    s.status === "ACTIVE"
                                      ? "#b9ccad"
                                      : s.status === "RESERVED"
                                      ? "#ffb86e"
                                      : s.status === "COMPLETED"
                                      ? "#dcdad3"
                                      : "#ffb3b3",
                                  backgroundColor:
                                    s.status === "ACTIVE"
                                      ? "#d5e9c8"
                                      : s.status === "RESERVED"
                                      ? "#ffdcbd"
                                      : s.status === "COMPLETED"
                                      ? "#ebe8e1"
                                      : "#ffdad6",
                                  color:
                                    s.status === "ACTIVE"
                                      ? "#3a4a33"
                                      : s.status === "RESERVED"
                                      ? "#442600"
                                      : s.status === "COMPLETED"
                                      ? "#53433d"
                                      : "#93000a",
                                  fontWeight: 500,
                                }}
                              />
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </Box>
              )}
            </CardContent>
          </Card>

          <ConfirmDialog
            open={confirmDelete}
            title="Delete client?"
            message="This will permanently delete the client. Only clients with no stay history can be deleted."
            confirmLabel="Delete"
            onConfirm={onDelete}
            onCancel={() => setConfirmDelete(false)}
            loading={deleting}
          />
        </>
      )}
    </AdminLayout>
  );
}