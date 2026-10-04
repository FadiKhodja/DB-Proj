"use client";
import Chip from "@mui/material/Chip";
import type { RoomStatus, StayStatus } from "../../types";

const roomColor: Record<RoomStatus, "success" | "error" | "warning" | "default"> = {
  AVAILABLE: "success",
  OCCUPIED: "error",
  MAINTENANCE: "warning",
};

const stayColor: Record<StayStatus, "primary" | "success" | "default" | "warning" | "error"> = {
  RESERVED: "warning",
  ACTIVE: "success",
  COMPLETED: "default",
  CANCELLED: "error",
};

export function RoomStatusBadge({ status }: { status: RoomStatus }) {
  return <Chip label={status} color={roomColor[status] ?? "default"} size="small" />;
}

export function StayStatusBadge({ status }: { status: StayStatus }) {
  return <Chip label={status} color={(stayColor[status] as never) ?? "default"} size="small" />;
}
