import { Request, Response, NextFunction } from "express";
import { Client } from "../models/Client";
import { Stay } from "../models/Stay";
import { createClientSchema, updateClientSchema, toggleBlacklistSchema } from "../validators/client";
import { parsePagination, paginationMeta } from "../utils/pagination";
import { buildClientDocumentFields } from "../services/clientService";
import { uploadBufferToCloudinary, deleteFromCloudinary } from "../utils/cloudinaryUpload";

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function listClients(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { page, limit, skip } = parsePagination(req.query as Record<string, unknown>);
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
    const documentType = typeof req.query.documentType === "string" ? req.query.documentType.trim() : "";
    const isBlacklisted = req.query.isBlacklisted;

    const filter: Record<string, unknown> = {};
    if (q) {
      const rx = new RegExp(escapeRegex(q), "i");
      filter.$or = [{ firstName: rx }, { lastName: rx }, { phone: rx }, { documentNumber: rx }, { documentNumberNormalized: rx }];
    }
    if (documentType) filter.documentType = documentType;
    if (isBlacklisted === "true") filter.isBlacklisted = true;
    else if (isBlacklisted === "false") filter.isBlacklisted = { $ne: true };

    const [items, total] = await Promise.all([
      Client.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Client.countDocuments(filter),
    ]);

    const clientIds = items.map((c) => c._id);
    const stayCounts = await Stay.aggregate([
      { $match: { clientId: { $in: clientIds } } },
      { $group: { _id: "$clientId", count: { $sum: 1 } } },
    ]);
    const countsMap = new Map(stayCounts.map((s) => [String(s._id), s.count]));
    const dataWithCounts = items.map((c) => ({
      ...c,
      staysCount: countsMap.get(String(c._id)) ?? 0,
    }));

    res.json({ data: dataWithCounts, meta: paginationMeta(total, page, limit) });
  } catch (err) {
    next(err);
  }
}

export async function getClient(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const client = await Client.findById(req.params.id).lean();
    if (!client) {
      res.status(404).json({ message: "Client not found", code: "CLIENT_NOT_FOUND" });
      return;
    }
    const stays = await Stay.find({ clientId: client._id }).populate("roomId").sort({ checkIn: -1 }).lean();
    res.json({ client, stays });
  } catch (err) {
    next(err);
  }
}

export async function createClient(req: Request, res: Response, next: NextFunction): Promise<void> {
  let uploadedPublicId: string | null = null;
  try {
    const data = createClientSchema.parse(req.body);
    const docFields = buildClientDocumentFields(data.documentType, data.documentNumber);

    // Handle optional file upload
    let documentImageUrl: string | undefined;
    let documentCloudinaryPublicId: string | undefined;
    const file = (req as unknown as { file?: Express.Multer.File }).file;
    if (file) {
      const result = await uploadBufferToCloudinary(file.buffer, "msila-motel/documents");
      documentImageUrl = result.secure_url;
      documentCloudinaryPublicId = result.public_id;
      uploadedPublicId = result.public_id;
    }

    const client = await Client.create({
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

    res.status(201).json(client);
  } catch (err) {
    if (uploadedPublicId) await deleteFromCloudinary(uploadedPublicId);
    // Duplicate key → 409
    if (err && typeof err === "object" && "code" in err && (err as { code: number }).code === 11000) {
      res.status(409).json({ message: "A client with this document already exists", code: "DUPLICATE_DOCUMENT" });
      return;
    }
    next(err);
  }
}

export async function updateClient(req: Request, res: Response, next: NextFunction): Promise<void> {
  let uploadedPublicId: string | null = null;
  try {
    const data = updateClientSchema.parse(req.body);
    const client = await Client.findById(req.params.id);
    if (!client) {
      res.status(404).json({ message: "Client not found", code: "CLIENT_NOT_FOUND" });
      return;
    }

    // If changing document identity, recompute normalized fields + check uniqueness
    if (data.documentType || data.documentNumber) {
      const newType = data.documentType ?? client.documentType;
      const newNum = data.documentNumber ?? client.documentNumber;
      const fields = buildClientDocumentFields(newType, newNum);
      // uniqueness check excluding self
      const conflict = await Client.findOne({
        _id: { $ne: client._id },
        documentType: fields.documentType,
        documentNumberNormalized: fields.documentNumberNormalized,
      });
      if (conflict) {
        res.status(409).json({ message: "Another client with this document already exists", code: "DUPLICATE_DOCUMENT" });
        return;
      }
      Object.assign(client, fields);
    }

    // Handle file replacement
    const file = (req as unknown as { file?: Express.Multer.File }).file;
    if (file) {
      const result = await uploadBufferToCloudinary(file.buffer, "msila-motel/documents");
      uploadedPublicId = result.public_id;
      if (client.documentCloudinaryPublicId) await deleteFromCloudinary(client.documentCloudinaryPublicId);
      client.documentImageUrl = result.secure_url;
      client.documentCloudinaryPublicId = result.public_id;
    }

    if (data.firstName !== undefined) client.firstName = data.firstName;
    if (data.lastName !== undefined) client.lastName = data.lastName;
    if (data.dateOfBirth !== undefined) client.dateOfBirth = data.dateOfBirth as Date | undefined;
    if (data.placeOfBirth !== undefined) client.placeOfBirth = data.placeOfBirth as string | undefined;
    if (data.nationality !== undefined) client.nationality = data.nationality as string | undefined;
    if (data.phone !== undefined) client.phone = data.phone as string | undefined;
    if (data.address !== undefined) client.address = data.address as string | undefined;
    if (data.notes !== undefined) client.notes = data.notes as string | undefined;

    await client.save();
    res.json(client);
  } catch (err) {
    if (uploadedPublicId) {
      const stillReferenced = await Client.exists({ documentCloudinaryPublicId: uploadedPublicId });
      if (!stillReferenced) await deleteFromCloudinary(uploadedPublicId);
    }
    next(err);
  }
}

export async function deleteClient(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      res.status(404).json({ message: "Client not found", code: "CLIENT_NOT_FOUND" });
      return;
    }
    const hasStays = await Stay.exists({ clientId: client._id });
    if (hasStays) {
      res.status(409).json({ message: "Cannot delete client with existing stays. Archive or keep history instead.", code: "CLIENT_HAS_STAYS" });
      return;
    }
    if (client.documentCloudinaryPublicId) await deleteFromCloudinary(client.documentCloudinaryPublicId);
    await client.deleteOne();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function toggleBlacklist(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = toggleBlacklistSchema.parse(req.body);
    const client = await Client.findById(req.params.id);
    if (!client) {
      res.status(404).json({ message: "Client not found", code: "CLIENT_NOT_FOUND" });
      return;
    }

    client.isBlacklisted = data.isBlacklisted;
    client.blacklistReason = data.isBlacklisted ? (data.blacklistReason as string | undefined) : undefined;
    client.blacklistedAt = data.isBlacklisted ? new Date() : undefined;

    await client.save();
    res.json(client);
  } catch (err) {
    next(err);
  }
}

export async function exportClientCardDocx(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { generateClientCardDocx } = require("../services/docxService");
    const client = await Client.findById(req.params.id).lean();
    if (!client) {
      res.status(404).json({ message: "Client not found", code: "CLIENT_NOT_FOUND" });
      return;
    }
    const latestStay = await Stay.findOne({ clientId: client._id }).populate("roomId").sort({ checkIn: -1 }).lean();
    let roomNumber = "105";
    if (latestStay && latestStay.roomId && typeof latestStay.roomId === "object" && "roomNumber" in latestStay.roomId) {
      roomNumber = (latestStay.roomId as { roomNumber: string }).roomNumber;
    }

    const docxBuffer = generateClientCardDocx({
      client,
      stay: latestStay || undefined,
      roomNumber,
    });

    const filename = `bitaqa_${client.documentNumber || "card"}.docx`;
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.send(docxBuffer);
  } catch (err) {
    next(err);
  }
}