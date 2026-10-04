"use client";
import Chip from "@mui/material/Chip";
import type { RoomStatus, StayStatus } from "../../types";

const roomStyles: Record<RoomStatus, { bg: string; color: string }> = {
  AVAILABLE: { bg: "#d5e9c8", color: "#3a4a33" },
  OCCUPIED: { bg: "#ffdcbd", color: "#442600" },
  MAINTENANCE: { bg: "#ffdad6", color: "#93000a" },
};

const stayStyles: Record<StayStatus, { bg: string; color: string }> = {
  RESERVED: { bg: "#ffdcbd", color: "#442600" },
  ACTIVE: { bg: "#d5e9c8", color: "#3a4a33" },
  COMPLETED: { bg: "#ebe8e1", color: "#53433d" },
  CANCELLED: { bg: "#ffdad6", color: "#93000a" },
};

export function RoomStatusBadge({ status }: { status: RoomStatus }) {
  const style = roomStyles[status];
  return (
    <Chip
      label={status}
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
  const style = stayStyles[status];
  return (
    <Chip
      label={status}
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