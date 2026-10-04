"use client";
import Chip from "@mui/material/Chip";
import { useT } from "@/hooks/useLocale";
import type { RoomStatus, StayStatus } from "@/types";

export function RoomStatusBadge({ status }: { status: RoomStatus }) {
  const { tEnum } = useT();
  const roomStyles: Record<RoomStatus, { bg: string; color: string }> = {
    AVAILABLE: { bg: "#d5e9c8", color: "#3a4a33" },
    OCCUPIED: { bg: "#ffdcbd", color: "#442600" },
    MAINTENANCE: { bg: "#ffdad6", color: "#93000a" },
  };

  const style = roomStyles[status];
  return (
    <Chip
      label={tEnum.roomStatus(status)}
      size="small"
      variant="outlined"
      sx={{
        borderColor: style.bg,
        backgroundColor: style.bg,
        color: style.color,
        fontWeight: 500,
        fontSize: "0.7rem",
      }}
    />
  );
}

export function StayStatusBadge({ status }: { status: StayStatus }) {
  const { tEnum } = useT();
  const stayStyles: Record<StayStatus, { bg: string; color: string }> = {
    RESERVED: { bg: "#ffdcbd", color: "#442600" },
    ACTIVE: { bg: "#d5e9c8", color: "#3a4a33" },
    COMPLETED: { bg: "#ebe8e1", color: "#53433d" },
    CANCELLED: { bg: "#ffdad6", color: "#93000a" },
  };

  const style = stayStyles[status];
  return (
    <Chip
      label={tEnum.stayStatus(status)}
      size="small"
      variant="outlined"
      sx={{
        borderColor: style.bg,
        backgroundColor: style.bg,
        color: style.color,
        fontWeight: 500,
        fontSize: "0.7rem",
      }}
    />
  );
}