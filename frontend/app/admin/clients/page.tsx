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
import PeopleIcon from "@mui/icons-material/People";
import AddIcon from "@mui/icons-material/Add";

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
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load clients");
    }
  }, [q, page, rowsPerPage]);

  useEffect(() => {
    if (ready) load();
  }, [ready, load]);

  if (!ready) return <Loading />;

  return (
    <AdminLayout>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4} flexWrap="wrap" gap={2}>
        <Box>
          <Typography variant="h3" fontWeight={700} gutterBottom>
            Clients
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage guest records and stay history
          </Typography>
        </Box>
        <Button variant="contained" component={Link} href="/register" startIcon={<AddIcon />}>
          New Registration
        </Button>
      </Box>

      <Card variant="elevation" sx={{ mb: 3 }}>
        <CardContent sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          <SearchField
            value={q}
            onChange={(v) => {
              setQ(v);
              setPage(0);
            }}
            placeholder="Search name, phone, document…"
            sx={{ minWidth: 300, flexGrow: 1 }}
          />
        </CardContent>
      </Card>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      {!data && !error && <Loading />}
      {data && data.data.length === 0 && (
        <Card variant="elevation">
          <CardContent sx={{ py: 6, textAlign: "center" }}>
            <PeopleIcon sx={{ fontSize: 48, color: "#dcdad3", mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No clients found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {q ? "Try adjusting your search" : "No clients registered yet"}
            </Typography>
          </CardContent>
        </Card>
      )}
      {data && data.data.length > 0 && (
        <Card variant="elevation">
          <Box sx={{ overflowX: "auto" }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Guest</TableCell>
                  <TableCell>Document</TableCell>
                  <TableCell>Phone</TableCell>
                  <TableCell>Stays</TableCell>
                  <TableCell>Registered</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.data.map((c) => (
                  <TableRow key={c._id} hover>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={2}>
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            backgroundColor: "#fff5f0",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#6f331a",
                            fontWeight: 600,
                            fontSize: "0.875rem",
                          }}
                        >
                          {c.firstName?.[0]}{c.lastName?.[0]}
                        </Box>
                        <Box>
                          <Typography variant="body2" fontWeight={500}>
                            {c.firstName} {c.lastName}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {c.documentType} {c.documentNumber}
                      </Typography>
                    </TableCell>
                    <TableCell>{c.phone ?? "—"}</TableCell>
                    <TableCell>
                      <Box
                        component="span"
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          px: 1.5,
                          py: 0.5,
                          borderRadius: "9999px",
                          fontSize: "0.7rem",
                          fontWeight: 600,
                          backgroundColor: "#ebe8e1",
                          color: "#53433d",
                        }}
                      >
                        View history
                      </Box>
                    </TableCell>
                    <TableCell>{new Date(c.createdAt).toLocaleDateString()}</TableCell>
                    <TableCell align="right">
                      <Button size="small" component={Link} href={`/admin/clients/${c._id}`}>
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
          <TablePagination
            component="div"
            count={data.meta.total}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={(_, p) => setPage(p)}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            sx={{ px: 3, pb: 2 }}
          />
        </Card>
      )}
    </AdminLayout>
  );
}