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
import AdminLayout from "../../../../components/templates/AdminLayout";
import Loading from "../../../../components/atoms/Loading";
import ConfirmDialog from "../../../../components/molecules/ConfirmDialog";
import { StayStatusBadge } from "../../../../components/atoms/StatusBadge";
import { useAuthGuard } from "../../../../hooks/useAuthGuard";
import { apiFetch } from "../../../../lib/api";
import type { Client, Stay } from "../../../../types";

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
    apiFetch<{ client: Client; stays: Stay[] }>(`/clients/${params.id}`).then(setData).catch((e: unknown) => setError(e instanceof Error ? e.message : "Failed to load client"));
  }, [ready, params.id]);

  async function onDelete() {
    setDeleting(true);
    try {
      await apiFetch(`/clients/${params.id}`, { method: "DELETE" });
      router.push("/admin/clients");
    } catch (e: unknown) { setError(e instanceof Error ? e.message : "Delete failed"); }
    finally { setDeleting(false); setConfirmDelete(false); }
  }

  if (!ready) return <Loading />;

  return (
    <AdminLayout>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {!data && !error && <Loading />}
      {data && (
        <>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h5" fontWeight={700}>{data.client.firstName} {data.client.lastName}</Typography>
            <Button color="error" variant="outlined" onClick={() => setConfirmDelete(true)}>Delete</Button>
          </Box>

          <Card variant="outlined" sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="subtitle2" fontWeight={600} gutterBottom>Identity</Typography>
              <Stack spacing={0.5} sx={{ "& span": { color: "text.secondary" } }}>
                <Typography variant="body2"><span>Document:</span> {data.client.documentType} — {data.client.documentNumber}</Typography>
                <Typography variant="body2"><span>Phone:</span> {data.client.phone ?? "—"}</Typography>
                <Typography variant="body2"><span>Address:</span> {data.client.address ?? "—"}</Typography>
                <Typography variant="body2"><span>Nationality:</span> {data.client.nationality ?? "—"}</Typography>
                <Typography variant="body2"><span>Place of birth:</span> {data.client.placeOfBirth ?? "—"}</Typography>
                {data.client.dateOfBirth && <Typography variant="body2"><span>Date of birth:</span> {new Date(data.client.dateOfBirth).toLocaleDateString()}</Typography>}
                {data.client.documentImageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element -- Cloudinary URL already optimized
                  <Box mt={1}><img src={data.client.documentImageUrl} alt="Document" style={{ maxWidth: 320, borderRadius: 8, border: "1px solid #e2e8f0" }} /></Box>
                )}
              </Stack>
            </CardContent>
          </Card>

          <Card variant="outlined">
            <CardContent>
              <Typography variant="subtitle2" fontWeight={600} gutterBottom>Stay History — {data.stays.length} stay(s)</Typography>
              {data.stays.length === 0 ? <Typography variant="body2" color="text.secondary">No stays yet.</Typography> : (
                <Box sx={{ overflowX: "auto" }}>
                  <Table size="small">
                    <TableHead><TableRow><TableCell>Room</TableCell><TableCell>Check-in</TableCell><TableCell>Check-out</TableCell><TableCell>Status</TableCell></TableRow></TableHead>
                    <TableBody>
                      {data.stays.map((s) => {
                        const room = s.roomId as unknown as { roomNumber?: string } | null;
                        return (
                          <TableRow key={s._id}>
                            <TableCell>{room?.roomNumber ?? String(s.roomId).slice(-4)}</TableCell>
                            <TableCell>{new Date(s.checkIn).toLocaleDateString()}</TableCell>
                            <TableCell>{s.actualCheckOut ? new Date(s.actualCheckOut).toLocaleDateString() : new Date(s.expectedCheckOut).toLocaleDateString()}</TableCell>
                            <TableCell><StayStatusBadge status={s.status} /></TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </Box>
              )}
            </CardContent>
          </Card>

          <ConfirmDialog open={confirmDelete} title="Delete client?" message="This will permanently delete the client. Only clients with no stay history can be deleted." confirmLabel="Delete" onConfirm={onDelete} onCancel={() => setConfirmDelete(false)} loading={deleting} />
        </>
      )}
    </AdminLayout>
  );
}
