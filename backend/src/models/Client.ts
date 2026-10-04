import mongoose, { Schema, Document, Model } from "mongoose";

export type DocumentType = "NATIONAL_ID" | "PASSPORT" | "DRIVING_LICENSE" | "RESIDENCE_CARD" | "OTHER";

export interface IClient extends Document {
  firstName: string;
  lastName: string;
  dateOfBirth?: Date;
  placeOfBirth?: string;
  nationality?: string;
  phone?: string;
  address?: string;
  documentType: DocumentType;
  documentNumber: string;
  /** Normalized form: UPPERCASE, no whitespace — used for uniqueness */
  documentNumberNormalized: string;
  documentImageUrl?: string;
  documentCloudinaryPublicId?: string;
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
    phone: { type: String, trim: true, maxlength: 30 },
    address: { type: String, trim: true, maxlength: 300 },
    documentType: {
      type: String,
      required: true,
      enum: ["NATIONAL_ID", "PASSPORT", "DRIVING_LICENSE", "RESIDENCE_CARD", "OTHER"],
    },
    documentNumber: { type: String, required: true, trim: true, maxlength: 80 },
    documentNumberNormalized: { type: String, required: true, trim: true },
    documentImageUrl: { type: String, trim: true },
    documentCloudinaryPublicId: { type: String, trim: true },
    notes: { type: String, trim: true, maxlength: 1000 },
  },
  { timestamps: true }
);

// Uniqueness is on (documentType + normalized number) — prevents duplicate clients
ClientSchema.index({ documentType: 1, documentNumberNormalized: 1 }, { unique: true });
ClientSchema.index({ lastName: 1, firstName: 1 });
ClientSchema.index({ phone: 1 });
ClientSchema.index({ createdAt: -1 });

export const Client: Model<IClient> = mongoose.models.Client || mongoose.model<IClient>("Client", ClientSchema);
