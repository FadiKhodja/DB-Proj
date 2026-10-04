import { z } from "zod";
import { documentTypes } from "./client";

export const registrationSchema = z.object({
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  dateOfBirth: z.coerce.date().optional().nullable(),
  placeOfBirth: z.string().trim().max(120).optional().nullable(),
  nationality: z.string().trim().max(80).optional().nullable(),
  phone: z.string().trim().max(30).optional().nullable(),
  address: z.string().trim().max(300).optional().nullable(),
  documentType: z.enum(documentTypes),
  documentNumber: z.string().trim().min(1).max(80),
  roomId: z.string().min(1, "Room is required"),
  checkIn: z.coerce.date(),
  expectedCheckOut: z.coerce.date(),
  notes: z.string().trim().max(1000).optional().nullable(),
}).refine((d) => d.expectedCheckOut > d.checkIn, {
  message: "expectedCheckOut must be after checkIn",
  path: ["expectedCheckOut"],
});

export type RegistrationInput = z.infer<typeof registrationSchema>;
