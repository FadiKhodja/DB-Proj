import mongoose, { Schema, Document, Model } from "mongoose";

export type DocumentType = "NATIONAL_ID" | "PASSPORT" | "DRIVING_LICENSE" | "RESIDENCE_CARD" | "OTHER";
export type MaritalStatus = "SINGLE" | "MARRIED" | "DIVORCED" | "WIDOWED";

export interface IClient extends Document {
  firstName: string;
  lastName: string;
  dateOfBirth?: Date;
  placeOfBirth?: string;
  nationality?: string;
  maritalStatus?: MaritalStatus;
  profession?: string;
  wilaya?: string;
  commune?: string;
  phone?: string;
  address?: string;
  documentType: DocumentType;
  documentNumber: string;
  /** Normalized form: UPPERCASE, no whitespace — used for uniqueness */
  documentNumberNormalized: string;
  documentIssueDate?: Date;
  documentIssuePlace?: string;
  documentImageUrl?: string;
  documentCloudinaryPublicId?: string;
  familyBookNumber?: string;
  familyBookImageUrl?: string;
  familyBookCloudinaryPublicId?: string;
  isBlacklisted?: boolean;
  blacklistReason?: string;
  blacklistedAt?: Date;
  isForeign?: boolean;
  foreignAddress?: string;
  entryPointToAlgeria?: string;
  passportIssueDate?: Date;
  passportExpiryDate?: Date;
  passportIssueAuthority?: string;
  residenceCardNumber?: string;
  residenceCardIssueDate?: Date;
  residenceCardExpiryDate?: Date;
  residenceCardAuthority?: string;
  visaIssueDate?: Date;
  visaExpiryDate?: Date;
  visaConsulate?: string;
  visaValidityPeriod?: string;
  visitReason?: string;
  visitPlace?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ClientSchema = new Schema<IClient>(
  {
    firstName: { type: String, required: true, trim: true, maxlength: 100 },
    lastName: { type: String, required: true, trim: true, maxlength: 100 },
    dateOfBirth: { type: Date },
    placeOfBirth: { type: String, trim: true, maxlength: 120 },
    nationality: { type: String, trim: true, maxlength: 80 },
    maritalStatus: {
      type: String,
      enum: ["SINGLE", "MARRIED", "DIVORCED", "WIDOWED"],
      default: "SINGLE",
    },
    profession: { type: String, trim: true, maxlength: 120 },
    wilaya: { type: String, trim: true, maxlength: 120 },
    commune: { type: String, trim: true, maxlength: 120 },
    phone: { type: String, trim: true, maxlength: 30 },
    address: { type: String, trim: true, maxlength: 300 },
    isForeign: { type: Boolean, default: false, index: true },
    foreignAddress: { type: String, trim: true, maxlength: 300 },
    entryPointToAlgeria: { type: String, trim: true, maxlength: 150 },
    passportIssueDate: { type: Date },
    passportExpiryDate: { type: Date },
    passportIssueAuthority: { type: String, trim: true, maxlength: 150 },
    residenceCardNumber: { type: String, trim: true, maxlength: 100 },
    residenceCardIssueDate: { type: Date },
    residenceCardExpiryDate: { type: Date },
    residenceCardAuthority: { type: String, trim: true, maxlength: 150 },
    visaIssueDate: { type: Date },
    visaExpiryDate: { type: Date },
    visaConsulate: { type: String, trim: true, maxlength: 150 },
    visaValidityPeriod: { type: String, trim: true, maxlength: 100 },
    visitReason: { type: String, trim: true, maxlength: 200 },
    visitPlace: { type: String, trim: true, maxlength: 200 },
    documentType: {
      type: String,
      required: true,
      enum: ["NATIONAL_ID", "PASSPORT", "DRIVING_LICENSE", "RESIDENCE_CARD", "OTHER"],
    },
    documentNumber: { type: String, required: true, trim: true, maxlength: 80 },
    documentNumberNormalized: { type: String, required: true, trim: true },
    documentIssueDate: { type: Date },
    documentIssuePlace: { type: String, trim: true, maxlength: 120 },
    documentImageUrl: { type: String, trim: true },
    documentCloudinaryPublicId: { type: String, trim: true },
    familyBookNumber: { type: String, trim: true, maxlength: 150 },
    familyBookImageUrl: { type: String, trim: true },
    familyBookCloudinaryPublicId: { type: String, trim: true },
    isBlacklisted: { type: Boolean, default: false, index: true },
    blacklistReason: { type: String, trim: true, maxlength: 500 },
    blacklistedAt: { type: Date },
    notes: { type: String, trim: true, maxlength: 1000 },
  },
  { timestamps: true }
);

// Uniqueness is on (documentType + normalized number) — prevents duplicate clients
ClientSchema.index({ documentType: 1, documentNumberNormalized: 1 }, { unique: true });
ClientSchema.index({ lastName: 1, firstName: 1 });
ClientSchema.index({ phone: 1 });
ClientSchema.index({ isBlacklisted: 1 });
ClientSchema.index({ createdAt: -1 });

export const Client: Model<IClient> = mongoose.models.Client || mongoose.model<IClient>("Client", ClientSchema);
