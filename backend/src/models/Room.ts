import mongoose, { Schema, Document, Model } from "mongoose";

export type RoomStatus = "AVAILABLE" | "OCCUPIED" | "MAINTENANCE";
export type RoomType = "SINGLE" | "DOUBLE" | "TRIPLE" | "SUITE" | "OTHER";

export interface IRoom extends Document {
  roomNumber: string;
  name?: string;
  floor?: number;
  type: RoomType;
  capacity: number;
  status: RoomStatus;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const RoomSchema = new Schema<IRoom>(
  {
    roomNumber: { type: String, required: true, trim: true, maxlength: 20 },
    name: { type: String, trim: true, maxlength: 80 },
    floor: { type: Number, min: 0, max: 50 },
    type: {
      type: String,
      enum: ["SINGLE", "DOUBLE", "TRIPLE", "SUITE", "OTHER"],
      default: "DOUBLE",
    },
    capacity: { type: Number, required: true, min: 1, max: 10, default: 2 },
    status: {
      type: String,
      enum: ["AVAILABLE", "OCCUPIED", "MAINTENANCE"],
      default: "AVAILABLE",
      index: true,
    },
    description: { type: String, trim: true, maxlength: 500 },
  },
  { timestamps: true }
);

RoomSchema.index({ roomNumber: 1 }, { unique: true });
RoomSchema.index({ status: 1 });
RoomSchema.index({ type: 1 });

export const Room: Model<IRoom> = mongoose.models.Room || mongoose.model<IRoom>("Room", RoomSchema);
