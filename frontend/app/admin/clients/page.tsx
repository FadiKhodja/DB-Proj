"use client";
import { useEffect, useState, useCallback } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import TablePagination from "@mui/material/TablePagination";
import Alert from "@mui/material/Alert";
import Link from "next/link";
import AdminLayout from "../../../components/templates/AdminLayout";
import SearchField from "../../../components/molecules/SearchField";
import Loading from "../../../components/atoms/Loading";
import EmptyState from "../../../components/atoms/EmptyState";
import { useAuthGuard } from "../../../hooks/useAuthGuard";
import { apiFetch } from "../../../lib/api";
import type { Client, Paginated } from "../../../types";

export default function ClientsPage() {
  const ready = useAuthGuard();
  const [q, setQ] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(20);
  const [data, setData] = useState<Paginated<Client> | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const res = await apiFetch<Paginated<Client>>("/clients", { params: { q, page: page + 1, limit: rowsPerPage } });
      setData(res);
    } catch (e: unknown) { setError(e instanceof Error ? e.message : "Failed to load clients"); }
  }, [q, page, rowsPerPage]);

  useEffect(() => { if (ready) load(); }, [ready, load]);

  if (!ready) return <Loading />;

  return (
    <AdminLayout>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2} flexWrap="wrap" gap={2}>
        <Typography variant="h5" fontWeight={700}>Clients</Typography>
        <Button variant="contained" component={Link} href="/register">New Registration</Button>
      </Box>
      <Card variant="outlined" sx={{ mb: 2 }}>
        <CardContent sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          <SearchField value={q} onChange={(v) => { setQ(v); setPage(0); }} placeholder="Search name, phone, document…" />
        </CardContent>
      </Card>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {!data && !error && <Loading />}
      {data && data.data.length === 0 && <EmptyState message="No clients found." />}
      {data && data.data.length > 0 && (
        <Card variant="outlined">
          <Box sx={{ overflowX: "auto" }}>
            <Table size="small">
              <TableHead>
                <TableRow><TableCell>Name</TableCell><TableCell>Document</TableCell><TableCell>Phone</TableCell><TableCell>Actions</TableCell></TableRow>
              </TableHead>
              <TableBody>
                {data.data.map((c) => (
                  <TableRow key={c._id} hover>
                    <TableCell>{c.firstName} {c.lastName}</TableCell>
                    <TableCell>{c.documentType} — {c.documentNumber}</TableCell>
                    <TableCell>{c.phone ?? "—"}</TableCell>
                    <TableCell><Button size="small" component={Link} href={`/admin/clients/${c._id}`}>View</Button></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
          <TablePagination component="div" count={data.meta.total} page={page} rowsPerPage={rowsPerPage} onPageChange={(_, p) => setPage(p)} onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }} />
        </Card>
      )}
    </AdminLayout>
  );
}
