import { Request, Response, NextFunction } from "express";
import { Client } from "../models/Client";
import { Room } from "../models/Room";
import { Stay } from "../models/Stay";
import { registrationSchema } from "../validators/registration";
import { buildClientDocumentFields, findClientByDocument } from "../services/clientService";
import { assertRoomAvailable } from "../services/availabilityService";
import { syncRoomOccupancy } from "../services/roomService";
import { uploadBufferToCloudinary, deleteFromCloudinary } from "../utils/cloudinaryUpload";

export async function register(req: Request, res: Response, next: NextFunction): Promise<void> {
  let uploadedPublicId: string | null = null;
  try {
    const data = registrationSchema.parse(req.body);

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

    // Handle optional document photo (upload before DB writes; cleanup on failure)
    let documentImageUrl: string | undefined;
    let documentCloudinaryPublicId: string | undefined;
    const file = (req as unknown as { file?: Express.Multer.File }).file;
    if (file) {
      const result = await uploadBufferToCloudinary(file.buffer, "msila-motel/documents");
      documentImageUrl = result.secure_url;
      documentCloudinaryPublicId = result.public_id;
      uploadedPublicId = result.public_id;
    }

    // Returning-client logic: find by documentType + normalized documentNumber
    let client = await findClientByDocument(data.documentType, data.documentNumber);
    let isReturning = false;

    if (client) {
      isReturning = true;
      // Do NOT overwrite existing client identity; preserve existing data.
      // Optionally could flag mismatch for admin review, but per spec we keep existing info unchanged.
    } else {
      const docFields = buildClientDocumentFields(data.documentType, data.documentNumber);
      client = await Client.create({
        firstName: data.firstName,
        lastName: data.lastName,
        dateOfBirth: data.dateOfBirth ?? undefined,
        placeOfBirth: data.placeOfBirth ?? undefined,
        nationality: data.nationality ?? undefined,
        phone: data.phone ?? undefined,
        address: data.address ?? undefined,
        ...docFields,
        documentImageUrl,
        documentCloudinaryPublicId,
        notes: data.notes ?? undefined,
      });
    }

    // If returning client and they uploaded a new document image, store it if client has none
    if (isReturning && documentImageUrl && !client.documentImageUrl) {
      client.documentImageUrl = documentImageUrl;
      client.documentCloudinaryPublicId = documentCloudinaryPublicId;
      await client.save();
    } else if (isReturning && uploadedPublicId && client.documentImageUrl) {
      // Returning client already has doc image; clean up the just-uploaded one to avoid orphan
      // Only if we didn't just save it above — i.e., client already had an image
      // We already set uploadedPublicId; if we didn't attach it, delete it
      const wasAttached = client.documentCloudinaryPublicId === uploadedPublicId;
      if (!wasAttached) await deleteFromCloudinary(uploadedPublicId);
    }

    const stay = await Stay.create({
      clientId: client._id,
      roomId: room._id,
      checkIn: data.checkIn,
      expectedCheckOut: data.expectedCheckOut,
      status: "RESERVED",
      notes: data.notes ?? undefined,
    });

    await syncRoomOccupancy(String(room._id));

    const populatedStay = await Stay.findById(stay._id).populate("clientId").populate("roomId").lean();

    res.status(201).json({
      message: isReturning ? "Welcome back — new stay created" : "Registration successful",
      isReturning,
      client,
      stay: populatedStay,
    });
  } catch (err) {
    // Clean up orphan upload if DB failed after upload
    if (uploadedPublicId) {
      // Check if any client now references it; if not, delete
      const stillReferenced = await Client.exists({ documentCloudinaryPublicId: uploadedPublicId });
      if (!stillReferenced) await deleteFromCloudinary(uploadedPublicId);
    }
    if (err && typeof err === "object" && "code" in err && (err as { code: number }).code === 11000) {
      // Race: client was created concurrently between find and create
      res.status(409).json({ message: "A client with this document was just created. Please retry.", code: "DUPLICATE_DOCUMENT" });
      return;
    }
    next(err);
  }
}