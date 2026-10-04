import { Stay } from "../models/Stay";
import { Types } from "mongoose";

/**
 * Returns true if [checkIn, expectedCheckOut) overlaps any RESERVED/ACTIVE stay for the room.
 * Overlap condition: existing.checkIn < requested.expectedCheckOut && existing.expectedCheckOut > requested.checkIn
 */
export async function isRoomAvailable(
  roomId: string | Types.ObjectId,
  checkIn: Date,
  expectedCheckOut: Date,
  excludeStayId?: string | Types.ObjectId
): Promise<boolean> {
  const overlap = await findOverlappingStay(roomId, checkIn, expectedCheckOut, excludeStayId);
  return overlap === null;
}

export async function findOverlappingStay(
  roomId: string | Types.ObjectId,
  checkIn: Date,
  expectedCheckOut: Date,
  excludeStayId?: string | Types.ObjectId
) {
  const filter: Record<string, unknown> = {
    roomId,
    status: { $in: ["RESERVED", "ACTIVE"] },
    checkIn: { $lt: expectedCheckOut },
    expectedCheckOut: { $gt: checkIn },
  };
  if (excludeStayId) filter._id = { $ne: excludeStayId };
  return Stay.findOne(filter).lean();
}

export async function assertRoomAvailable(
  roomId: string | Types.ObjectId,
  checkIn: Date,
  expectedCheckOut: Date,
  excludeStayId?: string | Types.ObjectId
): Promise<void> {
  const overlap = await findOverlappingStay(roomId, checkIn, expectedCheckOut, excludeStayId);
  if (overlap) {
    const err = new Error("Room is not available for the requested dates (overlapping stay exists)") as Error & { statusCode: number; overlappingStayId: unknown };
    err.statusCode = 409;
    err.overlappingStayId = overlap._id;
    throw err;
  }
}
