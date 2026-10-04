"use client";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useT } from "@/hooks/useLocale";

interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  confirmColor?: "primary" | "error" | "secondary";
  disabled?: boolean;
  confirming?: boolean;
}

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel,
  confirmColor = "primary",
  disabled,
  confirming,
}: ConfirmDialogProps) {
  const { t } = useT();

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <Typography>{message}</Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={confirming}>
          {t("mui.confirmDialog.cancel")}
        </Button>
        <Button
          variant="contained"
          color={confirmColor}
          onClick={onConfirm}
          disabled={disabled || confirming}
        >
          {confirming ? t("mui.confirmDialog.pleaseWait") : confirmLabel ?? t("mui.confirmDialog.confirm")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}