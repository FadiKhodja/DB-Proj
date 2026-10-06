import mongoose, { Schema, Document, Model, Types } from "mongoose";

export type StayStatus = "RESERVED" | "ACTIVE" | "COMPLETED" | "CANCELLED";

export interface IStay extends Document {
  clientId: Types.ObjectId;
  roomId: Types.ObjectId;
  checkIn: Date;
  expectedCheckOut: Date;
  actualCheckOut?: Date;
  status: StayStatus;
  childrenUnder15?: string;
  visaNumber?: string;
  entryDateToAlgeria?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const StaySchema = new Schema<IStay>(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "Client", required: true, index: true },
    roomId: { type: Schema.Types.ObjectId, ref: "Room", required: true, index: true },
    checkIn: { type: Date, required: true, index: true },
    expectedCheckOut: { type: Date, required: true, index: true },
    actualCheckOut: { type: Date },
    status: {
      type: String,
      enum: ["RESERVED", "ACTIVE", "COMPLETED", "CANCELLED"],
      default: "RESERVED",
      index: true,
    },
    childrenUnder15: { type: String, trim: true, maxlength: 300 },
    visaNumber: { type: String, trim: true, maxlength: 100 },
    entryDateToAlgeria: { type: Date },
    notes: { type: String, trim: true, maxlength: 1000 },
  },
  { timestamps: true }
);

StaySchema.index({ roomId: 1, status: 1, checkIn: 1, expectedCheckOut: 1 });
StaySchema.index({ clientId: 1, status: 1 });
StaySchema.index({ status: 1, checkIn: 1 });

StaySchema.pre("validate", function (next) {
  if (this.checkIn && this.expectedCheckOut && this.expectedCheckOut <= this.checkIn) {
    return next(new Error("expectedCheckOut must be after checkIn"));
  }
  next();
});

export const Stay: Model<IStay> = mongoose.models.Stay || mongoose.model<IStay>("Stay", StaySchema);
