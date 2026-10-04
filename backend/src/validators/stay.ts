import { z } from "zod";
import { Types } from "mongoose";

export const stayStatuses = ["RESERVED", "ACTIVE", "COMPLETED", "CANCELLED"] as const;

const objectId = z.string().refine((v) => Types.ObjectId.isValid(v), { message: "Invalid ObjectId" });

export const createStaySchema = z.object({
  clientId: objectId,
  roomId: objectId,
  checkIn: z.coerce.date(),
  expectedCheckOut: z.coerce.date(),
  notes: z.string().trim().max(1000).optional().nullable(),
}).refine((d) => d.expectedCheckOut > d.checkIn, {
  message: "expectedCheckOut must be after checkIn",
  path: ["expectedCheckOut"],
});

export const updateStaySchema = z.object({
  checkIn: z.coerce.date().optional(),
  expectedCheckOut: z.coerce.date().optional(),
  notes: z.string().trim().max(1000).optional().nullable(),
  status: z.enum(stayStatuses).optional(),
}).refine((d) => !d.checkIn || !d.expectedCheckOut || d.expectedCheckOut > d.checkIn, {
  message: "expectedCheckOut must be after checkIn",
  path: ["expectedCheckOut"],
});

export type CreateStayInput = z.infer<typeof createStaySchema>;
export type UpdateStayInput = z.infer<typeof updateStaySchema>;
