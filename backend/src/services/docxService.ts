import AdmZip from "adm-zip";
import fs from "fs";
import path from "path";
import { Client, Stay } from "../types";

const DOCUMENT_TYPE_LABELS_AR: Record<string, string> = {
  NATIONAL_ID: "بطاقة التعريف الوطنية",
  PASSPORT: "جواز السفر",
  DRIVING_LICENSE: "رخصة القيادة",
  RESIDENCE_CARD: "بطاقة الإقامة",
  OTHER: "وثيقة أخرى",
};

/**
 * Escapes special XML characters for safe string insertion into word/document.xml
 */
function escapeXml(str: string): string {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Formats a Date object or ISO string into DD, MM, YYYY components
 */
function parseDateParts(dateInput?: string | Date) {
  if (!dateInput) {
    const d = new Date();
    return {
      day: String(d.getDate()).padStart(2, "0"),
      month: String(d.getMonth() + 1).padStart(2, "0"),
      year: String(d.getFullYear()),
      iso: d.toISOString().split("T")[0] + "T00:00:00Z",
    };
  }

  if (dateInput instanceof Date) {
    const day = String(dateInput.getUTCDate()).padStart(2, "0");
    const month = String(dateInput.getUTCMonth() + 1).padStart(2, "0");
    const year = String(dateInput.getUTCFullYear());
    return { day, month, year, iso: `${year}-${month}-${day}T00:00:00Z` };
  }

  const cleanStr = String(dateInput).split("T")[0].split(" ")[0];
  const parts = cleanStr.split(/[-/.]/);
  if (parts.length === 3) {
    if (parts[0].length === 4) {
      // YYYY-MM-DD
      const year = parts[0];
      const month = parts[1].padStart(2, "0");
      const day = parts[2].padStart(2, "0");
      return { day, month, year, iso: `${year}-${month}-${day}T00:00:00Z` };
    } else if (parts[2].length === 4) {
      // DD-MM-YYYY
      const day = parts[0].padStart(2, "0");
      const month = parts[1].padStart(2, "0");
      const year = parts[2];
      return { day, month, year, iso: `${year}-${month}-${day}T00:00:00Z` };
    }
  }

  const d = new Date(dateInput);
  if (!isNaN(d.getTime())) {
    const day = String(d.getUTCDate()).padStart(2, "0");
    const month = String(d.getUTCMonth() + 1).padStart(2, "0");
    const year = String(d.getUTCFullYear());
    return { day, month, year, iso: `${year}-${month}-${day}T00:00:00Z` };
  }

  return { day: "01", month: "01", year: "2026", iso: "2026-01-01T00:00:00Z" };
}

/**
 * Finds template file across possible relative locations
 */
function resolveTemplatePath(): string {
  const possiblePaths = [
    path.join(process.cwd(), "templates/card-template.docx"),
    path.join(process.cwd(), "../templates/card-template.docx"),
    path.join(__dirname, "../../../templates/card-template.docx"),
    path.join(__dirname, "../../templates/card-template.docx"),
  ];

  for (const p of possiblePaths) {
    if (fs.existsSync(p)) {
      return p;
    }
  }

  throw new Error("Template file card-template.docx not found in templates directory");
}

export interface FillCardDataOptions {
  client: Partial<Client>;
  stay?: Partial<Stay>;
  roomNumber?: string;
}

/**
 * Fills card-template.docx by replacing exact placeholders in word/document.xml
 * Returns a Buffer of the generated .docx file
 */
export function generateClientCardDocx(options: FillCardDataOptions): Buffer {
  const templatePath = resolveTemplatePath();
  const zip = new AdmZip(templatePath);

  const docEntry = zip.getEntry("word/document.xml");
  if (!docEntry) {
    throw new Error("Invalid DOCX template: word/document.xml missing");
  }

  let xml = docEntry.getData().toString("utf-8");

  const { client, stay, roomNumber } = options;

  // Name splitting helper for Arabic & Latin parts
  const rawLastName = client.lastName || "";
  const rawFirstName = client.firstName || "";

  // Extract Arabic & Latin parts if present, or format as uppercase for Latin
  const extractParts = (text: string) => {
    const latinMatch = text.match(/[A-Za-z][A-Za-z '.-]*/g);
    const latinPart = latinMatch ? latinMatch.join(" ").trim().toUpperCase() : "";
    const arPart = text.replace(/[A-Za-z'.-]/g, "").replace(/\s+/g, " ").trim();
    return { ar: arPart || text, fr: latinPart };
  };

  const surnameParts = extractParts(rawLastName);
  const firstNameParts = extractParts(rawFirstName);

  const birthDateParts = parseDateParts(client.dateOfBirth || "1983-10-12");
  const issueDateParts = parseDateParts(client.documentIssueDate || "2024-08-26");
  const msilaDateParts = parseDateParts(stay?.checkIn || new Date());

  const wilaya = client.wilaya || "";
  const commune = client.commune || "";

  let domicileVal = "";
  if (commune) {
    domicileVal = commune.startsWith("بلدية") ? commune : `بلدية ${commune}`;
  } else if (client.address) {
    domicileVal = client.address;
  }

  let resWilayaVal = "";
  if (wilaya) {
    resWilayaVal = wilaya.startsWith("ولاية") ? wilaya : `ولاية ${wilaya}`;
  }

  const valuesMap: Record<string, string> = {
    room: String(roomNumber || "105"),
    surname_ar: surnameParts.ar,
    surname_fr: surnameParts.fr,
    firstname_ar: firstNameParts.ar,
    firstname_fr: firstNameParts.fr,
    // Word birth date format with RLM U+200F before each part
    birthdate_text: `\u200f${birthDateParts.day}\u200f-${birthDateParts.month}\u200f-${birthDateParts.year}`,
    birthdate_iso: birthDateParts.iso,
    birth_wilaya: client.placeOfBirth || wilaya || "",
    profession: client.profession || "لاشيء",
    domicile: domicileVal,
    res_wilaya: resWilayaVal,
    nationality: client.nationality || "جزائرية",
    id_type: client.documentType
      ? DOCUMENT_TYPE_LABELS_AR[client.documentType] || client.documentType
      : "بطاقة التعريف الوطنية",
    id_number: client.documentNumber || "",
    issue_date: `${issueDateParts.day}/${issueDateParts.month}/${issueDateParts.year}`,
    issue_date_iso: issueDateParts.iso,
    issued_wilaya: wilaya,
    issued_commune: commune,
    msila_date: `${msilaDateParts.day}/${msilaDateParts.month}/${msilaDateParts.year}`,
    msila_date_iso: msilaDateParts.iso,
  };

  // Perform exact replacement for each {{placeholder}}
  for (const [key, rawVal] of Object.entries(valuesMap)) {
    const placeholder = `{{${key}}}`;
    const escapedVal = escapeXml(rawVal);
    xml = xml.split(placeholder).join(escapedVal);
  }

  // Assert that no unfilled placeholders remain
  if (xml.includes("{{")) {
    const match = xml.match(/\{\{[^}]+\}\}/g);
    throw new Error(`Unfilled placeholders remaining in document.xml: ${match?.join(", ")}`);
  }

  // Update word/document.xml in zip while leaving all other files unchanged
  zip.updateFile("word/document.xml", Buffer.from(xml, "utf-8"));

  return zip.toBuffer();
}
