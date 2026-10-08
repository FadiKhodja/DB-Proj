import { z } from "zod";

export const documentTypes = ["NATIONAL_ID", "PASSPORT", "DRIVING_LICENSE", "RESIDENCE_CARD", "OTHER"] as const;
export const maritalStatuses = ["SINGLE", "MARRIED", "DIVORCED", "WIDOWED"] as const;

export const createClientSchema = z.object({
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  dateOfBirth: z.coerce.date().optional().nullable().refine((d) => !d || d <= new Date(), { message: "Date of birth cannot be in the future" }),
  placeOfBirth: z.string().trim().max(120).optional().nullable(),
  nationality: z.string().trim().max(80).optional().nullable(),
  maritalStatus: z.enum(maritalStatuses).optional().nullable(),
  profession: z.string().trim().max(120).optional().nullable(),
  wilaya: z.string().trim().max(120).optional().nullable(),
  commune: z.string().trim().max(120).optional().nullable(),
  phone: z.string().trim().max(30).optional().nullable(),
  address: z.string().trim().max(300).optional().nullable(),
  documentType: z.enum(documentTypes),
  documentNumber: z.string().trim().min(1).max(80),
  documentIssueDate: z.coerce.date().optional().nullable(),
  documentIssuePlace: z.string().trim().max(120).optional().nullable(),
  familyBookNumber: z.string().trim().max(150).optional().nullable(),
  isForeign: z.boolean().optional().default(false),
  foreignAddress: z.string().trim().max(300).optional().nullable(),
  entryPointToAlgeria: z.string().trim().max(150).optional().nullable(),
  passportIssueDate: z.coerce.date().optional().nullable(),
  passportExpiryDate: z.coerce.date().optional().nullable(),
  passportIssueAuthority: z.string().trim().max(150).optional().nullable(),
  residenceCardNumber: z.string().trim().max(100).optional().nullable(),
  residenceCardIssueDate: z.coerce.date().optional().nullable(),
  residenceCardExpiryDate: z.coerce.date().optional().nullable(),
  residenceCardAuthority: z.string().trim().max(150).optional().nullable(),
  visaIssueDate: z.coerce.date().optional().nullable(),
  visaExpiryDate: z.coerce.date().optional().nullable(),
  visaConsulate: z.string().trim().max(150).optional().nullable(),
  visaValidityPeriod: z.string().trim().max(100).optional().nullable(),
  visitReason: z.string().trim().max(200).optional().nullable(),
  visitPlace: z.string().trim().max(200).optional().nullable(),
  notes: z.string().trim().max(1000).optional().nullable(),
});

export const updateClientSchema = createClientSchema.partial().extend({
  documentType: z.enum(documentTypes).optional(),
  documentNumber: z.string().trim().min(1).max(80).optional(),
});

export const toggleBlacklistSchema = z.object({
  isBlacklisted: z.boolean(),
  blacklistReason: z.string().trim().max(500).optional().nullable(),
});

export type CreateClientInput = z.infer<typeof createClientSchema>;
export type UpdateClientInput = z.infer<typeof updateClientSchema>;
export type ToggleBlacklistInput = z.infer<typeof toggleBlacklistSchema>;
