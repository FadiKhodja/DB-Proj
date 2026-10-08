"use client";

import { useEffect, useState, useCallback } from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TablePagination from "@mui/material/TablePagination";
import Alert from "@mui/material/Alert";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import MenuItem from "@mui/material/MenuItem";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";
import Link from "next/link";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import VisibilityIcon from "@mui/icons-material/Visibility";
import PublicIcon from "@mui/icons-material/Public";
import PrintIcon from "@mui/icons-material/Print";
import BlockIcon from "@mui/icons-material/Block";

import { useT } from "@/hooks/useLocale";
import type { Client, Stay, Paginated } from "@/types";
import { apiFetch } from "@/lib/api";
import AddForeignClientModal from "@/components/organisms/AddForeignClientModal";
import ForeignTravelerCardReceipt from "@/components/organisms/ForeignTravelerCardReceipt";
import TravelerCardReceipt from "@/components/organisms/TravelerCardReceipt";

export default function ClientsPage() {
  const { t, tEnum, formatDate, isRtl } = useT();
  const [clients, setClients] = useState<Client[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [blacklistFilter, setBlacklistFilter] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Blacklist Modal State
  const [blacklistModalClient, setBlacklistModalClient] = useState<Client | null>(null);
  const [blacklistReasonInput, setBlacklistReasonInput] = useState("");
  const [togglingBlacklist, setTogglingBlacklist] = useState(false);

  // Modal State
  const [foreignModalOpen, setForeignModalOpen] = useState(false);
  const [printReceiptData, setPrintReceiptData] = useState<{ client: Client; stay?: Partial<Stay>; roomNumber?: string } | null>(null);

  const fetchClients = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      params.set("page", String(page + 1));
      params.set("limit", String(rowsPerPage));
      if (search.trim()) params.set("q", search.trim());
      if (blacklistFilter) params.set("isBlacklisted", blacklistFilter);
      const res = await apiFetch<Paginated<Client>>(`/clients?${params.toString()}`);
      setClients(res.data);
      setTotal(res.meta.total);
    } catch {
      setError(t("loadFailed"));
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, search, blacklistFilter, t]);

  const handleToggleBlacklist = async () => {
    if (!blacklistModalClient) return;
    setTogglingBlacklist(true);
    try {
      await apiFetch(`/clients/${blacklistModalClient._id}/blacklist`, {
        method: "PATCH",
        body: JSON.stringify({
          isBlacklisted: !blacklistModalClient.isBlacklisted,
          blacklistReason: blacklistReasonInput,
        }),
      });
      setBlacklistModalClient(null);
      setBlacklistReasonInput("");
      fetchClients();
    } catch {
      setError("فشل تحديث حالة الحظر للنزيل");
    } finally {
      setTogglingBlacklist(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, [fetchClients]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(0);
  };

  const handlePageChange = (_: unknown, newPage: number) => setPage(newPage);
  const handleRowsPerPageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(Number(e.target.value));
    setPage(0);
  };

  const handleForeignSuccess = (client: Client, stay: Partial<Stay>, roomNumber: string) => {
    fetchClients();
    setPrintReceiptData({ client, stay, roomNumber });
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4, flexWrap: "wrap", gap: 2 }}>
        <Box>
          <Typography variant="h3" gutterBottom>
            {t("clients")}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {t("clientsSubtitle")}
          </Typography>
        </Box>

        <Stack direction="row" spacing={2} flexWrap="wrap">
          <Button
            variant="contained"
            color="secondary"
            startIcon={<PublicIcon />}
            onClick={() => setForeignModalOpen(true)}
            sx={{ borderRadius: 2 }}
          >
            {t("addForeignClient") || "إضافة نزيل أجنبي"}
          </Button>
          <Button
            variant="contained"
            startIcon={<PersonAddIcon />}
            component={Link}
            href="/register"
            sx={{ borderRadius: 2 }}
          >
            {t("newRegistration")}
          </Button>
        </Stack>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      <Box sx={{ mb: 3, display: "flex", gap: 2, flexWrap: "wrap", alignItems: "center" }}>
        <TextField
          placeholder={t("searchPlaceholder")}
          value={search}
          onChange={(e) => handleSearchChange(e.target.value)}
          size="small"
          sx={{ minWidth: 280 }}
          InputProps={{
            startAdornment: (
              <Box component="span" sx={{ color: "#53433d", display: "flex", alignItems: "center", me: 1 }}>
                🔍
              </Box>
            ),
          }}
        />

        <TextField
          select
          size="small"
          label={t("blacklist") || "قائمة الحظر / الحالة"}
          value={blacklistFilter}
          onChange={(e) => {
            setBlacklistFilter(e.target.value);
            setPage(0);
          }}
          sx={{ minWidth: 200 }}
        >
          <MenuItem value="">{t("filterAll") || "جميع النزلاء (الكل)"}</MenuItem>
          <MenuItem value="false">{t("filterActive") || "النشطين (غير محظورين)"}</MenuItem>
          <MenuItem value="true">{t("filterBlacklisted") || "المحظورين (قائمة الحظر)"}</MenuItem>
        </TextField>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" py={6}>{t("loading")}</Box>
      ) : total === 0 ? (
        <Box textAlign="center" py={6}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            {search ? t("noClientsFound") : t("noClientsYet")}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ display: "block" }}>
            {search ? t("adjustSearch") : t("adjustSearch")}
          </Typography>
        </Box>
      ) : (
        <>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>{t("guest")}</TableCell>
                  <TableCell>{t("document")}</TableCell>
                  <TableCell>{t("phone")}</TableCell>
                  <TableCell>{t("stays")}</TableCell>
                  <TableCell>{t("registered")}</TableCell>
                  <TableCell sx={{ textAlign: isRtl ? "left" : "right" }}>{t("actions")}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {clients.map((c) => (
                  <TableRow key={c._id} hover sx={c.isBlacklisted ? { backgroundColor: "rgba(211, 47, 47, 0.04)" } : undefined}>
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
                        <Typography variant="body2" fontWeight={600} color="text.primary">
                          {c.firstName} {c.lastName}
                        </Typography>
                        {c.isBlacklisted && (
                          <Chip label={t("blocked") || "محظور"} size="small" color="error" variant="filled" sx={{ fontWeight: 700 }} />
                        )}
                        {c.isForeign && (
                          <Chip label={t("foreignBadge") || "أجنبي"} size="small" color="secondary" variant="outlined" />
                        )}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <span>{tEnum.documentType(c.documentType)}</span>
                        <Typography variant="body2" color="text.secondary" component="span">
                          <bdi dir="ltr" className="font-mono">{c.documentNumber}</bdi>
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{c.phone ? <bdi dir="ltr" className="font-mono">{c.phone}</bdi> : t("notProvided")}</TableCell>
                    <TableCell>{c.staysCount ?? 0}</TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.primary">
                        {formatDate(c.createdAt)}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ textAlign: isRtl ? "left" : "right" }}>
                      <Stack direction="row" spacing={1} justifyContent={isRtl ? "flex-start" : "flex-end"}>
                        <Button
                          size="small"
                          color={c.isBlacklisted ? "success" : "error"}
                          variant="outlined"
                          startIcon={<BlockIcon />}
                          onClick={() => {
                            setBlacklistModalClient(c);
                            setBlacklistReasonInput(c.blacklistReason || "");
                          }}
                        >
                          {c.isBlacklisted ? (t("unblockClient") || "إلغاء الحظر") : (t("blockClient") || "حظر")}
                        </Button>
                        <Button
                          size="small"
                          variant="outlined"
                          startIcon={<PrintIcon />}
                          onClick={() => setPrintReceiptData({ client: c })}
                        >
                          {t("printTravelerCard") || "بطاقة النزيل"}
                        </Button>
                        <Button size="small" component={Link} href={`/admin/clients/${c._id}`} startIcon={<VisibilityIcon />}>
                          {t("view")}
                        </Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            count={total}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
            labelRowsPerPage={t("mui.tablePagination.rowsPerPage")}
            labelDisplayedRows={({ from, to, count }) => t("mui.tablePagination.displayedRows", { from, to, count })}
          />
        </>
      )}

      {/* BLOCK / UNBLOCK CONFIRMATION DIALOG */}
      <Dialog open={!!blacklistModalClient} onClose={() => setBlacklistModalClient(null)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {blacklistModalClient?.isBlacklisted
            ? (t("unblockConfirmTitle") || "تأكيد إلغاء حظر الزبون")
            : (t("blockConfirmTitle") || "تأكيد حظر الزبون")}
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ mb: 2 }}>
            {blacklistModalClient?.isBlacklisted
              ? (t("unblockConfirmMsg") || "هل أنت تأكد من إلغاء حظر هذا الزبون وتمكينه من الحجز مجدداً؟")
              : (t("blockConfirmMsg") || "هل أنت تأكد من وضع هذا الزبون في قائمة الحظر؟ لن يتمكن من الحجز أو التسجيل في المرقد.")}
          </DialogContentText>
          {!blacklistModalClient?.isBlacklisted && (
            <TextField
              fullWidth
              multiline
              rows={2}
              label={t("blacklistReason") || "سبب الحظر (اختياري)"}
              placeholder={t("blacklistReasonPlaceholder") || "اكتب سبب حظر هذا الزبون..."}
              value={blacklistReasonInput}
              onChange={(e) => setBlacklistReasonInput(e.target.value)}
              sx={{ mt: 1 }}
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setBlacklistModalClient(null)} disabled={togglingBlacklist}>
            {t("mui.confirmDialog.cancel")}
          </Button>
          <Button
            onClick={handleToggleBlacklist}
            color={blacklistModalClient?.isBlacklisted ? "success" : "error"}
            variant="contained"
            disabled={togglingBlacklist}
          >
            {togglingBlacklist ? t("mui.confirmDialog.pleaseWait") : t("mui.confirmDialog.confirm")}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ADD FOREIGN CLIENT MODAL */}
      <AddForeignClientModal
        open={foreignModalOpen}
        onClose={() => setForeignModalOpen(false)}
        onSuccess={handleForeignSuccess}
      />

      {/* DYNAMIC RECEIPT PRINTING MODAL SWITCHER */}
      {printReceiptData && (
        printReceiptData.client.isForeign ? (
          <ForeignTravelerCardReceipt
            client={printReceiptData.client}
            stay={printReceiptData.stay}
            roomNumber={printReceiptData.roomNumber}
            onClose={() => setPrintReceiptData(null)}
          />
        ) : (
          <TravelerCardReceipt
            client={printReceiptData.client}
            stay={printReceiptData.stay}
            roomNumber={printReceiptData.roomNumber}
            onClose={() => setPrintReceiptData(null)}
          />
        )
      )}
    </Container>
  );
}