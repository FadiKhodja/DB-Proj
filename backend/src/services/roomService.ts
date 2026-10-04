import { Room } from "../models/Room";
import { Stay } from "../models/Stay";

export async function syncRoomOccupancy(roomId: string): Promise<void> {
  const activeStay = await Stay.findOne({ roomId, status: { $in: ["RESERVED", "ACTIVE"] } }).lean();
  const room = await Room.findById(roomId);
  if (!room) return;
  if (room.status === "MAINTENANCE") return; // do not auto-change maintenance rooms
  const nextStatus = activeStay ? "OCCUPIED" : "AVAILABLE";
  if (room.status !== nextStatus) {
    room.status = nextStatus as typeof room.status;
    await room.save();
  }
}

export async function releaseRoomIfNoActiveStay(roomId: string): Promise<void> {
  const hasActive = await Stay.exists({ roomId, status: { $in: ["RESERVED", "ACTIVE"] } });
  if (!hasActive) {
    const room = await Room.findById(roomId);
    if (room && room.status !== "MAINTENANCE") {
      room.status = "AVAILABLE";
      await room.save();
    }
  }
}
