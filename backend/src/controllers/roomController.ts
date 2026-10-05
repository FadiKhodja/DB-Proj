import { Request, Response, NextFunction } from "express";
import { Room } from "../models/Room";
import { Stay } from "../models/Stay";
import { createRoomSchema, updateRoomSchema } from "../validators/room";
import { parsePagination, paginationMeta } from "../utils/pagination";

export async function listRooms(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { page, limit, skip } = parsePagination(req.query as Record<string, unknown>);
    const status = typeof req.query.status === "string" ? req.query.status.trim() : "";
    const type = typeof req.query.type === "string" ? req.query.type.trim() : "";
    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;
    if (type) filter.type = type;

    const [items, total] = await Promise.all([
      Room.find(filter).sort({ roomNumber: 1 }).skip(skip).limit(limit).lean(),
      Room.countDocuments(filter),
    ]);

    const roomIds = items.map((r) => r._id);
    const activeStays = await Stay.find({
      roomId: { $in: roomIds },
      status: { $in: ["ACTIVE", "RESERVED"] },
    })
      .populate("clientId")
      .lean();

    const stayByRoomMap = new Map();
    for (const stay of activeStays) {
      const rId = typeof stay.roomId === "object" && stay.roomId !== null ? (stay.roomId as { _id?: unknown })._id : stay.roomId;
      stayByRoomMap.set(String(rId), stay);
    }

    const dataWithStays = items.map((r) => ({
      ...r,
      currentStay: stayByRoomMap.get(String(r._id)) ?? null,
    }));

    res.json({ data: dataWithStays, meta: paginationMeta(total, page, limit) });
  } catch (err) {
    next(err);
  }
}

export async function getRoom(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const room = await Room.findById(req.params.id).lean();
    if (!room) {
      res.status(404).json({ message: "Room not found", code: "ROOM_NOT_FOUND" });
      return;
    }
    const activeStay = await Stay.findOne({ roomId: room._id, status: { $in: ["RESERVED", "ACTIVE"] } })
      .populate("clientId")
      .lean();
    res.json({ room, activeStay });
  } catch (err) {
    next(err);
  }
}

export async function createRoom(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = createRoomSchema.parse(req.body);
    const room = await Room.create({
      roomNumber: data.roomNumber,
      name: data.name ?? undefined,
      floor: data.floor ?? undefined,
      type: data.type ?? "DOUBLE",
      capacity: data.capacity ?? 2,
      status: data.status ?? "AVAILABLE",
      description: data.description ?? undefined,
    });
    res.status(201).json(room);
  } catch (err) {
    if (err && typeof err === "object" && "code" in err && (err as { code: number }).code === 11000) {
      res.status(409).json({ message: "Room number already exists", code: "ROOM_NUMBER_EXISTS" });
      return;
    }
    next(err);
  }
}

export async function updateRoom(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = updateRoomSchema.parse(req.body);
    const room = await Room.findById(req.params.id);
    if (!room) {
      res.status(404).json({ message: "Room not found", code: "ROOM_NOT_FOUND" });
      return;
    }
    if (data.roomNumber !== undefined) room.roomNumber = data.roomNumber;
    if (data.name !== undefined) room.name = data.name as string | undefined;
    if (data.floor !== undefined) room.floor = data.floor as number | undefined;
    if (data.type !== undefined) room.type = data.type as typeof room.type;
    if (data.capacity !== undefined) room.capacity = data.capacity;
    if (data.status !== undefined) room.status = data.status as typeof room.status;
    if (data.description !== undefined) room.description = data.description as string | undefined;
    await room.save();
    res.json(room);
  } catch (err) {
    if (err && typeof err === "object" && "code" in err && (err as { code: number }).code === 11000) {
      res.status(409).json({ message: "Room number already exists", code: "ROOM_NUMBER_EXISTS" });
      return;
    }
    next(err);
  }
}

export async function deleteRoom(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) {
      res.status(404).json({ message: "Room not found", code: "ROOM_NOT_FOUND" });
      return;
    }
    const hasStays = await Stay.exists({ roomId: room._id });
    if (hasStays) {
      res.status(409).json({ message: "Cannot delete room with stay history. Set status to MAINTENANCE instead.", code: "ROOM_HAS_HISTORY" });
      return;
    }
    await room.deleteOne();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}