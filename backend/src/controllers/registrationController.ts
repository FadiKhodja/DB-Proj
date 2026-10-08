import { Request, Response, NextFunction } from "express";
import { Client } from "../models/Client";
import { Room } from "../models/Room";
import { Stay } from "../models/Stay";
import { registrationSchema } from "../validators/registration";
import { buildClientDocumentFields, findClientByDocument } from "../services/clientService";
import { assertRoomAvailable } from "../services/availabilityService";
import { syncRoomOccupancy } from "../services/roomService";
import { uploadBufferToCloudinary, deleteFromCloudinary } from "../utils/cloudinaryUpload";

type MulterFiles = { [fieldname: string]: Express.Multer.File[] };

export async function register(req: Request, res: Response, next: NextFunction): Promise<void> {
  const uploadedPublicIds: string[] = [];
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

    const files = (req as unknown as { files?: MulterFiles }).files;
    const documentFile = files?.documentImage?.[0];
    const familyBookFile = files?.familyBookImage?.[0];

    // Returning-client logic: find by documentType + normalized documentNumber
    let client = await findClientByDocument(data.documentType, data.documentNumber);
    const isReturning = !!client;

    // Check if client is blacklisted
    const docFields = buildClientDocumentFields(data.documentType, data.documentNumber);
    const blacklistedClient = await Client.findOne({
      isBlacklisted: true,
      $or: [
        { documentType: data.documentType, documentNumberNormalized: docFields.documentNumberNormalized },
        { documentNumberNormalized: docFields.documentNumberNormalized },
        ...(data.phone ? [{ phone: data.phone.trim() }] : []),
      ],
    });

    if (blacklistedClient || client?.isBlacklisted) {
      const reason = blacklistedClient?.blacklistReason || client?.blacklistReason;
      res.status(403).json({
        message: "هذا الزبون محظور من التسجيل. (This client is blacklisted and cannot register)",
        code: "CLIENT_BLACKLISTED",
        reason: reason ?? undefined,
      });
      return;
    }

    // Document image is required for new clients
    if (!isReturning && !documentFile) {
      res.status(400).json({ message: "ID Document photo is required", code: "DOCUMENT_IMAGE_REQUIRED" });
      return;
    }

    // Family Book image is required for married new clients
    if (!isReturning && data.maritalStatus === "MARRIED" && !familyBookFile) {
      res.status(400).json({ message: "Family Book photo is required when married", code: "FAMILY_BOOK_REQUIRED" });
      return;
    }

    let documentImageUrl: string | undefined;
    let documentCloudinaryPublicId: string | undefined;
    if (documentFile) {
      const result = await uploadBufferToCloudinary(documentFile.buffer, "msila-motel/documents");
      documentImageUrl = result.secure_url;
      documentCloudinaryPublicId = result.public_id;
      uploadedPublicIds.push(result.public_id);
    }

    let familyBookImageUrl: string | undefined;
    let familyBookCloudinaryPublicId: string | undefined;
    if (familyBookFile) {
      const result = await uploadBufferToCloudinary(familyBookFile.buffer, "msila-motel/family_books");
      familyBookImageUrl = result.secure_url;
      familyBookCloudinaryPublicId = result.public_id;
      uploadedPublicIds.push(result.public_id);
    }

    if (client) {
      // Return guest: update images if not present
      if (documentImageUrl && !client.documentImageUrl) {
        client.documentImageUrl = documentImageUrl;
        client.documentCloudinaryPublicId = documentCloudinaryPublicId;
      }
      if (familyBookImageUrl && !client.familyBookImageUrl) {
        client.familyBookImageUrl = familyBookImageUrl;
        client.familyBookCloudinaryPublicId = familyBookCloudinaryPublicId;
      }
      if (data.maritalStatus) client.maritalStatus = data.maritalStatus;
      if (data.profession) client.profession = data.profession;
      if (data.wilaya) client.wilaya = data.wilaya;
      if (data.commune) client.commune = data.commune;
      if (data.familyBookNumber) client.familyBookNumber = data.familyBookNumber;
      if (data.isForeign !== undefined) client.isForeign = data.isForeign;
      if (data.foreignAddress) client.foreignAddress = data.foreignAddress;
      if (data.entryPointToAlgeria) client.entryPointToAlgeria = data.entryPointToAlgeria;
      if (data.passportIssueDate) client.passportIssueDate = data.passportIssueDate;
      if (data.passportExpiryDate) client.passportExpiryDate = data.passportExpiryDate;
      if (data.passportIssueAuthority) client.passportIssueAuthority = data.passportIssueAuthority;
      if (data.residenceCardNumber) client.residenceCardNumber = data.residenceCardNumber;
      if (data.residenceCardIssueDate) client.residenceCardIssueDate = data.residenceCardIssueDate;
      if (data.residenceCardExpiryDate) client.residenceCardExpiryDate = data.residenceCardExpiryDate;
      if (data.residenceCardAuthority) client.residenceCardAuthority = data.residenceCardAuthority;
      if (data.visaIssueDate) client.visaIssueDate = data.visaIssueDate;
      if (data.visaExpiryDate) client.visaExpiryDate = data.visaExpiryDate;
      if (data.visaConsulate) client.visaConsulate = data.visaConsulate;
      if (data.visaValidityPeriod) client.visaValidityPeriod = data.visaValidityPeriod;
      if (data.visitReason) client.visitReason = data.visitReason;
      if (data.visitPlace) client.visitPlace = data.visitPlace;
      await client.save();
    } else {
      const docFields = buildClientDocumentFields(data.documentType, data.documentNumber);
      client = await Client.create({
        firstName: data.firstName,
        lastName: data.lastName,
        dateOfBirth: data.dateOfBirth ?? undefined,
        placeOfBirth: data.placeOfBirth ?? undefined,
        nationality: data.nationality ?? undefined,
        maritalStatus: data.maritalStatus ?? "SINGLE",
        profession: data.profession ?? undefined,
        wilaya: data.wilaya ?? undefined,
        commune: data.commune ?? undefined,
        phone: data.phone ?? undefined,
        address: data.address ?? undefined,
        isForeign: data.isForeign ?? false,
        foreignAddress: data.foreignAddress ?? undefined,
        entryPointToAlgeria: data.entryPointToAlgeria ?? undefined,
        passportIssueDate: data.passportIssueDate ?? undefined,
        passportExpiryDate: data.passportExpiryDate ?? undefined,
        passportIssueAuthority: data.passportIssueAuthority ?? undefined,
        residenceCardNumber: data.residenceCardNumber ?? undefined,
        residenceCardIssueDate: data.residenceCardIssueDate ?? undefined,
        residenceCardExpiryDate: data.residenceCardExpiryDate ?? undefined,
        residenceCardAuthority: data.residenceCardAuthority ?? undefined,
        visaIssueDate: data.visaIssueDate ?? undefined,
        visaExpiryDate: data.visaExpiryDate ?? undefined,
        visaConsulate: data.visaConsulate ?? undefined,
        visaValidityPeriod: data.visaValidityPeriod ?? undefined,
        visitReason: data.visitReason ?? undefined,
        visitPlace: data.visitPlace ?? undefined,
        ...docFields,
        documentIssueDate: data.documentIssueDate ?? undefined,
        documentIssuePlace: data.documentIssuePlace ?? undefined,
        documentImageUrl,
        documentCloudinaryPublicId,
        familyBookNumber: data.familyBookNumber ?? undefined,
        familyBookImageUrl,
        familyBookCloudinaryPublicId,
        notes: data.notes ?? undefined,
      });
    }

    const stay = await Stay.create({
      clientId: client._id,
      roomId: room._id,
      checkIn: data.checkIn,
      expectedCheckOut: data.expectedCheckOut,
      status: "RESERVED",
      childrenUnder15: data.childrenUnder15 ?? undefined,
      visaNumber: data.visaNumber ?? undefined,
      entryDateToAlgeria: data.entryDateToAlgeria ?? undefined,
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
    // Clean up orphan uploads if DB failed
    for (const pubId of uploadedPublicIds) {
      const stillReferenced =
        (await Client.exists({ documentCloudinaryPublicId: pubId })) ||
        (await Client.exists({ familyBookCloudinaryPublicId: pubId }));
      if (!stillReferenced) {
        await deleteFromCloudinary(pubId).catch(() => {});
      }
    }
    if (err && typeof err === "object" && "code" in err && (err as { code: number }).code === 11000) {
      res.status(409).json({ message: "A client with this document was just created. Please retry.", code: "DUPLICATE_DOCUMENT" });
      return;
    }
    next(err);
  }
}