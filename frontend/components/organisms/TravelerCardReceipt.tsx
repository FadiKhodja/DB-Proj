"use client";

import React from "react";
import { Client, Stay, DocumentType } from "@/types";

interface TravelerCardReceiptProps {
  client: Client;
  stay?: Partial<Stay>;
  roomNumber?: string;
  onClose?: () => void;
}

const DOCUMENT_TYPE_LABELS_AR: Record<DocumentType, string> = {
  NATIONAL_ID: "بطاقة التعريف الوطنية",
  PASSPORT: "جواز السفر",
  DRIVING_LICENSE: "رخصة القيادة",
  RESIDENCE_CARD: "بطاقة الإقامة",
  OTHER: "وثيقة أخرى",
};

export const TravelerCardReceipt: React.FC<TravelerCardReceiptProps> = ({
  client,
  stay,
  roomNumber = "105",
  onClose,
}) => {
  const handlePrint = () => {
    // Grab ONLY the two card pages — NOT the wrapper div (which has padding/flex/gap
    // that causes extra blank pages on Linux and size drift on Windows).
    const pages = Array.from(
      document.querySelectorAll<HTMLElement>(".printable-card-page")
    );
    if (pages.length === 0) return;

    const origin = window.location.origin;

    // Clone each page, fix relative img URLs, strip app-specific classes
    const pagesHtml = pages
      .map((p) => {
        const clone = p.cloneNode(true) as HTMLElement;
        clone.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
          const src = img.getAttribute("src") || "";
          if (src.startsWith("/")) img.setAttribute("src", `${origin}${src}`);
        });
        clone.className = "printable-card-page";
        return clone.outerHTML;
      })
      .join("\n");

    const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>بطاقة المسافر</title>
  <style>
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    @page { size: 82mm 112mm; margin: 0; }
    html, body {
      width: 82mm;
      height: 224mm;
      overflow: hidden;
      background: #fff;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .printable-card-page {
      position: relative;
      width: 82mm;
      height: 112mm;
      overflow: hidden;
      background: #fff;
      page-break-after: always;
      break-after: page;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .printable-card-page:last-of-type {
      page-break-after: avoid !important;
      break-after: avoid !important;
    }
    .printable-card-page > img {
      position: absolute; left: 0; top: 0;
      width: 82mm; height: 112mm; display: block;
    }
    .printable-card-page > svg {
      position: absolute; left: 0; top: 0;
      width: 82mm; height: 112mm; display: block;
    }
    svg text { white-space: pre; fill: #000; }
    .cal  { font-family: Calibri, Carlito, Arial, 'Liberation Sans', sans-serif; font-weight: 700; }
    .ari  { font-family: Arial, 'Liberation Sans', Helvetica, sans-serif; font-weight: 700; }
    .tnr  { font-family: 'Times New Roman', 'Liberation Serif', Tinos, serif; }
    .bask { font-family: 'Baskerville Old Face', 'Libre Baskerville', Baskerville, serif; font-weight: 400; }
    .rtl  { direction: rtl; unicode-bidi: embed; }
  </style>
</head>
<body>
${pagesHtml}
</body>
</html>`;

    const printWindow = window.open("", "_blank", "width=320,height=450");
    if (!printWindow) {
      alert("يرجى السماح بالنوافذ المنبثقة لهذا الموقع لطباعة البطاقة.");
      return;
    }
    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.onload = () => {
      printWindow.focus();
      // Small delay: Safari needs extra time to decode/paint background PNGs
      // before the print dialog opens. 400 ms is imperceptible to the user.
      setTimeout(() => {
        printWindow.print();
        setTimeout(() => printWindow.close(), 1500);
      }, 400);
    };
  };

  const handleDownloadDocx = async () => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
      const res = await fetch(`${apiUrl}/clients/${client._id}/export-docx`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
        },
      });
      if (!res.ok) throw new Error("Download failed");
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `bitaqa_${client.documentNumber || client._id}.docx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch {
      alert("فشل تحميل بطاقة المسافر بصيغة Word (.docx)");
    }
  };

  // 1. Room Number
  const roomVal = roomNumber || "";

  // 2. Surname: "<Arabic> <LATIN CAPS>"
  const surnameVal = client.lastName || "";

  // 3. First Name: "<Arabic>  <LATIN CAPS>" (2 spaces)
  const firstNameVal = client.firstName || "";

  // 4. Birth Date: PRINT AS YYYY-MM-DD left-to-right (e.g. "1983-10-12")
  const formatYmdDate = (dateStr?: string): string => {
    if (!dateStr) return "";
    const cleanStr = dateStr.split("T")[0].split(" ")[0];
    const parts = cleanStr.split(/[-/.]/);
    if (parts.length === 3) {
      if (parts[0].length === 4) {
        return `${parts[0]}-${parts[1].padStart(2, "0")}-${parts[2].padStart(2, "0")}`;
      } else if (parts[2].length === 4) {
        return `${parts[2]}-${parts[1].padStart(2, "0")}-${parts[0].padStart(2, "0")}`;
      }
    }
    const d = new Date(cleanStr);
    if (!isNaN(d.getTime())) {
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    }
    return dateStr;
  };

  const birthDateVal = formatYmdDate(client.dateOfBirth);

  // 5. Birth Wilaya
  const birthWilayaVal = client.placeOfBirth || client.wilaya || "";

  // 6. Profession
  const professionVal = client.profession || "";

  // 7. Domicile
  let domicileVal = "";
  if (client.commune) {
    domicileVal = client.commune.startsWith("بلدية") ? client.commune : `بلدية ${client.commune}`;
  } else if (client.address) {
    domicileVal = client.address;
  }

  // 8. Residence Wilaya (as "ولاية X")
  let residenceWilayaVal = "";
  if (client.wilaya) {
    residenceWilayaVal = client.wilaya.startsWith("ولاية") ? client.wilaya : `ولاية ${client.wilaya}`;
  }

  // 9. Nationality
  const nationalityVal = client.nationality || "";

  // PAGE 2 VALUES
  // 10. ID Type (on Nature line)
  const idTypeVal = client.documentType
    ? DOCUMENT_TYPE_LABELS_AR[client.documentType] || client.documentType
    : "";

  // 11. ID Number
  const idNumberVal = client.documentNumber || "";

  // 12. Issue Date (PRINT ONLY "26/08/2024", NO COLON)
  const formatDmyDate = (dateStr?: string): string => {
    if (!dateStr) return "";
    const cleanStr = dateStr.split("T")[0].split(" ")[0];
    const parts = cleanStr.split(/[-/.]/);
    if (parts.length === 3) {
      if (parts[2].length === 4) {
        return `${parts[0].padStart(2, "0")}/${parts[1].padStart(2, "0")}/${parts[2]}`;
      } else if (parts[0].length === 4) {
        return `${parts[2].padStart(2, "0")}/${parts[1].padStart(2, "0")}/${parts[0]}`;
      }
    }
    return dateStr;
  };

  const idIssueDateVal = formatDmyDate(client.documentIssueDate);

  // 13. Issued By: "<wilaya>" + 12 spaces + "<commune>"
  let issuedByVal = client.documentIssuePlace || "";
  if (!issuedByVal && (client.wilaya || client.commune)) {
    const w = client.wilaya || "";
    const c = client.commune || "";
    issuedByVal = `${w}            ${c}`;
  }

  // 14. M'sila Date (check-in or registration date)
  const checkInDateVal = stay?.checkIn
    ? formatDmyDate(stay.checkIn.toString())
    : formatDmyDate(new Date().toISOString());

  // Dynamic font-size for long values so they shrink instead of overflowing
  const getFontSize = (baseSize: number, text: string, maxLen: number = 22) => {
    if (!text || text.length <= maxLen) return baseSize;
    return Math.max(8, Number((baseSize * (maxLen / text.length)).toFixed(2)));
  };

  return (
    <div className="bg-slate-900/80 backdrop-blur-md fixed inset-0 z-50 overflow-y-auto p-4 flex items-center justify-center">
      {/* Container Modal */}
      <div className="bg-slate-900 text-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden border border-slate-800 my-8">
        {/* Action Header - Hidden on Print */}
        <div className="no-print bg-slate-950 px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🖨️</span>
            <div>
              <h3 className="font-bold text-lg text-white">بطاقة المسافرين (Carte Voyageur)</h3>
              <p className="text-xs text-slate-400">82mm x 112mm fixed background PNG with 1:1 SVG text overlay</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleDownloadDocx}
              className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-blue-900/30 transition-all duration-200 flex items-center gap-2 text-sm"
            >
              <span>📄</span>
              <span>تصدير Word (.docx)</span>
            </button>
            <button
              onClick={handlePrint}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-900/30 transition-all duration-200 flex items-center gap-2 text-sm"
            >
              <span>🖨️</span>
              <span>طباعة بطاقة المسافرين (Print 1:1)</span>
            </button>
            {onClose && (
              <button
                onClick={onClose}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium px-4 py-2.5 rounded-xl transition-all duration-200 text-sm"
              >
                إغلاق
              </button>
            )}
          </div>
        </div>

        {/* PRINTABLE CARD CONTENT AREA - PRECISE 2 PAGES WITH BACKGROUND PNG + SVG OVERLAY */}
        <div
          id="printable-traveler-card"
          className="p-6 bg-slate-800 flex flex-col items-center gap-6"
        >
          {/* ================= PAGE 1 (FRONT) ================= */}
          <div className="printable-card-page">
            <img src="/assets/card-front.png" alt="Card Front Background" />
            <svg viewBox="0 0 232.56 317.52">
              {/* Room Number */}
              {roomVal && (
                <text
                  x="29.61"
                  y="63.89"
                  textAnchor="middle"
                  className="bask"
                  fontSize="12"
                  stroke="#000"
                  strokeWidth="0.343"
                  letterSpacing="0.096"
                >
                  {roomVal}
                </text>
              )}

              {/* Surname */}
              {surnameVal && (
                <text
                  x="122.90"
                  y="91.03"
                  textAnchor="middle"
                  className="cal rtl"
                  fontSize={getFontSize(11.04, surnameVal, 24)}
                >
                  {surnameVal}
                </text>
              )}

              {/* First Name (Arabic Arial Bold, Latin Calibri Bold) */}
              {firstNameVal && (
                <text
                  x="122.82"
                  y="112.18"
                  textAnchor="middle"
                  className="ari rtl"
                  fontSize={getFontSize(12, firstNameVal, 24)}
                >
                  {firstNameVal.split(/([A-Za-z][A-Za-z '.-]*)/).map((s, idx) =>
                    /^[A-Za-z]/.test(s) ? (
                      <tspan key={idx} className="cal">
                        {s}
                      </tspan>
                    ) : (
                      s
                    )
                  )}
                </text>
              )}

              {/* Birth Date (digits Calibri Bold, hyphens Arial Bold, YYYY-MM-DD left-to-right) */}
              {birthDateVal && (
                <text
                  x="122.93"
                  y="137.86"
                  textAnchor="middle"
                  className="cal"
                  fontSize="13.92"
                >
                  {birthDateVal.split(/(-)/).map((s, idx) =>
                    s === "-" ? (
                      <tspan key={idx} className="ari">
                        -
                      </tspan>
                    ) : (
                      s
                    )
                  )}
                </text>
              )}

              {/* Birth Wilaya */}
              {birthWilayaVal && (
                <text
                  x="122.85"
                  y="161.88"
                  textAnchor="middle"
                  className="ari rtl"
                  fontSize={getFontSize(12, birthWilayaVal, 20)}
                >
                  {birthWilayaVal}
                </text>
              )}

              {/* Profession */}
              {professionVal && (
                <text
                  x="122.91"
                  y="184.70"
                  textAnchor="middle"
                  className="ari rtl"
                  fontSize={getFontSize(12, professionVal, 20)}
                >
                  {professionVal}
                </text>
              )}

              {/* Domicile */}
              {domicileVal && (
                <text
                  x="122.80"
                  y="207.53"
                  textAnchor="middle"
                  className="ari rtl"
                  fontSize={getFontSize(12, domicileVal, 22)}
                >
                  {domicileVal}
                </text>
              )}

              {/* Residence Wilaya (as "ولاية X") */}
              {residenceWilayaVal && (
                <text
                  x="122.94"
                  y="230.57"
                  textAnchor="middle"
                  className="ari rtl"
                  fontSize={getFontSize(12, residenceWilayaVal, 22)}
                >
                  {residenceWilayaVal}
                </text>
              )}

              {/* Nationality (inside rounded box) */}
              {nationalityVal && (
                <text
                  x="162.89"
                  y="274.78"
                  textAnchor="middle"
                  className="ari rtl"
                  fontSize={getFontSize(18.024, nationalityVal, 12)}
                >
                  {nationalityVal}
                </text>
              )}
            </svg>
          </div>

          {/* ================= PAGE 2 (BACK) ================= */}
          <div className="printable-card-page">
            <img src="/assets/card-back.png" alt="Card Back Background" />
            <svg viewBox="0 0 232.56 317.52">
              {/* ID Document Type (on Nature line) */}
              {idTypeVal && (
                <text
                  x="119.31"
                  y="98.71"
                  textAnchor="middle"
                  className="ari rtl"
                  fontSize={getFontSize(13.92, idTypeVal, 24)}
                >
                  {idTypeVal}
                </text>
              )}

              {/* ID Number (on N°…… line) */}
              {idNumberVal && (
                <text
                  x="118.80"
                  y="146.28"
                  textAnchor="middle"
                  className="tnr"
                  fontSize="12.96"
                  fontWeight="700"
                >
                  {idNumberVal}
                </text>
              )}

              {/* Issue Date (on Délivre-le line, ONLY "26/08/2024", NO colon) */}
              {idIssueDateVal && (
                <text
                  x="122.26"
                  y="163.56"
                  textAnchor="middle"
                  className="tnr"
                  fontSize="13.92"
                  fontWeight="700"
                >
                  {idIssueDateVal}
                </text>
              )}

              {/* Issued By (on Par line: "<wilaya>" + 12 spaces + "<commune>") */}
              {issuedByVal && (
                <text
                  x="118.87"
                  y="179.90"
                  textAnchor="middle"
                  className="tnr rtl"
                  fontSize={getFontSize(12.96, issuedByVal, 30)}
                  fontWeight="700"
                >
                  {issuedByVal}
                </text>
              )}

              {/* M'sila Date (on M'sila le line: registration/check-in date) */}
              {checkInDateVal && (
                <text
                  x="115.17"
                  y="245.47"
                  textAnchor="middle"
                  className="tnr"
                  fontSize="13.92"
                  fontWeight="700"
                >
                  {checkInDateVal}
                </text>
              )}
            </svg>
          </div>
        </div>
      </div>

      {/* Embedded Print & Typography CSS */}
      <style jsx global>{`
        .printable-card-page {
          position: relative;
          width: 232.56pt;
          height: 317.52pt;
          overflow: hidden;
          page-break-after: always;
          break-after: page;
          background: #fff;
          box-sizing: border-box;
        }
        .printable-card-page:last-child {
          page-break-after: auto;
          break-after: auto;
        }
        .printable-card-page > img {
          position: absolute;
          left: 0;
          top: 0;
          width: 232.56pt;
          height: 317.52pt;
          display: block;
        }
        .printable-card-page > svg {
          position: absolute;
          left: 0;
          top: 0;
          width: 232.56pt;
          height: 317.52pt;
          display: block;
        }
        svg text {
          white-space: pre;
          fill: #000;
        }
        .cal {
          font-family: Calibri, Carlito, Arial, "Liberation Sans", sans-serif;
          font-weight: 700;
        }
        .ari {
          font-family: Arial, "Liberation Sans", Helvetica, sans-serif;
          font-weight: 700;
        }
        .tnr {
          font-family: "Times New Roman", "Liberation Serif", Tinos, serif;
        }
        .bask {
          font-family: "Baskerville Old Face", "Libre Baskerville", Baskerville, serif;
          font-weight: 400;
        }
        .rtl {
          direction: rtl;
          unicode-bidi: embed;
        }

        /* Print handled via dedicated print window — no @media print needed here */
      `}</style>
    </div>
  );
};

export default TravelerCardReceipt;


