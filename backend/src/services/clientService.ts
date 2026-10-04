import { Client } from "../models/Client";
import { normalizeDocumentNumber, normalizeDocumentType } from "../utils/normalize";

export async function findClientByDocument(documentType: string, documentNumber: string) {
  const type = normalizeDocumentType(documentType);
  const num = normalizeDocumentNumber(documentNumber);
  return Client.findOne({ documentType: type, documentNumberNormalized: num });
}

export function buildClientDocumentFields(documentType: string, documentNumber: string) {
  return {
    documentType: normalizeDocumentType(documentType),
    documentNumber: documentNumber.trim(),
    documentNumberNormalized: normalizeDocumentNumber(documentNumber),
  };
}
