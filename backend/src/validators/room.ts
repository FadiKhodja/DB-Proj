import { z } from "zod";

export const roomTypes = ["SINGLE", "DOUBLE", "TRIPLE", "SUITE", "OTHER"] as const;
export const roomStatuses = ["AVAILABLE", "OCCUPIED", "MAINTENANCE"] as const;

export const createRoomSchema = z.object({
  roomNumber: z.string().trim().min(1).max(20),
  name: z.string().trim().max(80).optional().nullable(),
  floor: z.coerce.number().int().min(0).max(50).optional().nullable(),
  type: z.enum(roomTypes).optional().default("DOUBLE"),
  capacity: z.coerce.number().int().min(1).max(10).optional().default(2),
  status: z.enum(roomStatuses).optional().default("AVAILABLE"),
  description: z.string().trim().max(500).optional().nullable(),
});

export const updateRoomSchema = z.object({
  roomNumber: z.string().trim().min(1).max(20).optional(),
  name: z.string().trim().max(80).optional().nullable(),
  floor: z.coerce.number().int().min(0).max(50).optional().nullable(),
  type: z.enum(roomTypes).optional(),
  capacity: z.coerce.number().int().min(1).max(10).optional(),
  status: z.enum(roomStatuses).optional(),
  description: z.string().trim().max(500).optional().nullable(),
});

export type CreateRoomInput = z.infer<typeof createRoomSchema>;
export type UpdateRoomInput = z.infer<typeof updateRoomSchema>;
