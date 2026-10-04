import { Request, Response, NextFunction } from "express";
import { Stay } from "../models/Stay";
import { Client } from "../models/Client";
import { Room } from "../models/Room";
import { createStaySchema, updateStaySchema } from "../validators/stay";
import { parsePagination, paginationMeta } from "../utils/pagination";
import { assertRoomAvailable } from "../services/availabilityService";
import { releaseRoomIfNoActiveStay, syncRoomOccupancy } from "../services/roomService";

export async function listStays(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { page, limit, skip } = parsePagination(req.query as Record<string, unknown>);
    const status = typeof req.query.status === "string" ? req.query.status.trim() : "";
    const clientId = typeof req.query.clientId === "string" ? req.query.clientId.trim() : "";
    const roomId = typeof req.query.roomId === "string" ? req.query.roomId.trim() : "";

    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;
    if (clientId) filter.clientId = clientId;
    if (roomId) filter.roomId = roomId;

    const [items, total] = await Promise.all([
      Stay.find(filter).populate("clientId").populate("roomId").sort({ checkIn: -1 }).skip(skip).limit(limit).lean(),
      Stay.countDocuments(filter),
    ]);
    res.json({ data: items, meta: paginationMeta(total, page, limit) });
  } catch (err) {
    next(err);
  }
}

export async function getStay(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const stay = await Stay.findById(req.params.id).populate("clientId").populate("roomId").lean();
    if (!stay) {
      res.status(404).json({ message: "Stay not found", code: "STAY_NOT_FOUND" });
      return;
    }
    res.json(stay);
  } catch (err) {
    next(err);
  }
}

export async function createStay(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = createStaySchema.parse(req.body);

    const client = await Client.findById(data.clientId);
    if (!client) {
      res.status(404).json({ message: "Client not found", code: "CLIENT_NOT_FOUND" });
      return;
    }
    const room = await Room.findById(data.roomId);
    if (!room) {
      res.status(404).json({ message: "Room not found", code: "ROOM_NOT_FOUND" });
      return;
    }
    if (room.status === "MAINTENANCE") {
      res.status(409).json({ message: "Room is under maintenance", code: "ROOM_MAINTENANCE" });
      return;
    }

    await assertRoomAvailable(String(room._id), data.checkIn, data.expectedCheckOut);

    const stay = await Stay.create({
      clientId: client._id,
      roomId: room._id,
      checkIn: data.checkIn,
      expectedCheckOut: data.expectedCheckOut,
      status: "RESERVED",
      notes: data.notes ?? undefined,
    });

    // Mark room occupied if checkIn is today or in the past; otherwise keep for overlap logic but still mark occupied for visibility
    // Simpler: if stay is RESERVED for a future-adjacent booking, room shows OCCUPIED when stay exists
    await syncRoomOccupancy(String(room._id));

    const populated = await Stay.findById(stay._id).populate("clientId").populate("roomId").lean();
    res.status(201).json(populated);
  } catch (err) {
    next(err);
  }
}

export async function updateStay(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = updateStaySchema.parse(req.body);
    const stay = await Stay.findById(req.params.id);
    if (!stay) {
      res.status(404).json({ message: "Stay not found", code: "STAY_NOT_FOUND" });
      return;
    }
    if (stay.status === "COMPLETED" || stay.status === "CANCELLED") {
      res.status(409).json({ message: `Cannot modify a ${stay.status} stay`, code: "STAY_IMMUTABLE" });
      return;
    }

    // If dates change, re-validate availability
    const newCheckIn = data.checkIn ?? stay.checkIn;
    const newExpected = data.expectedCheckOut ?? stay.expectedCheckOut;
    if (data.checkIn || data.expectedCheckOut) {
      if (newExpected <= newCheckIn) {
        res.status(400).json({ message: "expectedCheckOut must be after checkIn", code: "INVALID_DATES" });
        return;
      }
      await assertRoomAvailable(String(stay.roomId), newCheckIn, newExpected, String(stay._id));
      stay.checkIn = newCheckIn;
      stay.expectedCheckOut = newExpected;
    }
    if (data.notes !== undefined) stay.notes = data.notes as string | undefined;
    if (data.status !== undefined) stay.status = data.status as typeof stay.status;

    await stay.save();
    await syncRoomOccupancy(String(stay.roomId));
    const populated = await Stay.findById(stay._id).populate("clientId").populate("roomId").lean();
    res.json(populated);
  } catch (err) {
    next(err);
  }
}

export async function checkIn(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const stay = await Stay.findById(req.params.id);
    if (!stay) {
      res.status(404).json({ message: "Stay not found", code: "STAY_NOT_FOUND" });
      return;
    }
    if (stay.status !== "RESERVED") {
      res.status(409).json({ message: `Cannot check in a stay with status ${stay.status}`, code: "INVALID_STATUS_TRANSITION" });
      return;
    }
    stay.status = "ACTIVE";
    await stay.save();
    await syncRoomOccupancy(String(stay.roomId));
    const populated = await Stay.findById(stay._id).populate("clientId").populate("roomId").lean();
    res.json(populated);
  } catch (err) {
    next(err);
  }
}

export async function checkOut(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const stay = await Stay.findById(req.params.id);
    if (!stay) {
      res.status(404).json({ message: "Stay not found", code: "STAY_NOT_FOUND" });
      return;
    }
    if (stay.status !== "ACTIVE") {
      res.status(409).json({ message: `Cannot check out a stay with status ${stay.status}`, code: "INVALID_STATUS_TRANSITION" });
      return;
    }
    stay.status = "COMPLETED";
    stay.actualCheckOut = new Date();
    await stay.save();
    await releaseRoomIfNoActiveStay(String(stay.roomId));
    const populated = await Stay.findById(stay._id).populate("clientId").populate("roomId").lean();
    res.json(populated);
  } catch (err) {
    next(err);
  }
}

export async function cancelStay(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const stay = await Stay.findById(req.params.id);
    if (!stay) {
      res.status(404).json({ message: "Stay not found", code: "STAY_NOT_FOUND" });
      return;
    }
    if (stay.status !== "RESERVED") {
      res.status(409).json({ message: `Only RESERVED stays can be cancelled (current: ${stay.status})`, code: "INVALID_STATUS_TRANSITION" });
      return;
    }
    stay.status = "CANCELLED";
    await stay.save();
    await releaseRoomIfNoActiveStay(String(stay.roomId));
    const populated = await Stay.findById(stay._id).populate("clientId").populate("roomId").lean();
    res.json(populated);
  } catch (err) {
    next(err);
  }
}