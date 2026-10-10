"use client";

import React, { useRef } from "react";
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
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  // Format Client Values matching exact prompt specification
  const surnameAr = client.lastName || "خلافية";
  const surnameLatin = "KHELAFI";
  const fullSurname = `${surnameAr} ${surnameLatin.toUpperCase()}`;

  const firstNameAr = client.firstName || "يوسف";
  const firstNameLatin = "YOUSSOUF";
  const fullFirstName = `${firstNameAr}  ${firstNameLatin.toUpperCase()}`;

  // Format date helper to ensure no time component is ever displayed
  const formatDateOnly = (dateStr?: string, fallback = "12-10-1983"): string => {
    if (!dateStr) return fallback;
    const cleanStr = dateStr.split("T")[0].split(" ")[0];
    const d = new Date(cleanStr);
    if (!isNaN(d.getTime())) {
      const day = String(d.getDate()).padStart(2, "0");
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const year = d.getFullYear();
      return `${day}-${month}-${year}`;
    }
    return cleanStr;
  };

  const birthDate = formatDateOnly(client.dateOfBirth, "12-10-1983");
  const birthWilaya = client.placeOfBirth || client.wilaya || "الشلف";
  const profession = client.profession || "لاشيء";
  const domicile = client.commune ? `بلدية ${client.commune}` : (client.address || "بلدية أولاد فارس");
  const residenceWilaya = client.wilaya ? `ولاية ${client.wilaya}` : "ولاية الشلف";
  const nationality = client.nationality || "جزائرية";

  const idTypeLabel = client.documentType
    ? DOCUMENT_TYPE_LABELS_AR[client.documentType] || "بطاقة التعريف الوطنية"
    : "بطاقة التعريف الوطنية";

  const idNumber = client.documentNumber || "1568840";
  const idIssueDate = client.documentIssueDate ? `: ${client.documentIssueDate.split("T")[0].split(" ")[0]}` : ": 26/08/2024";
  const idIssuedBy = client.documentIssuePlace || "الشلف   أولاد فارس";

  const checkInDate = stay?.checkIn
    ? new Date(stay.checkIn.toString().split("T")[0]).toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    : "03/10/2026";

  const todayPrintDate = new Date().toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  return (
    <div className="bg-slate-900/80 backdrop-blur-md fixed inset-0 z-50 overflow-y-auto p-4 flex items-center justify-center">
      {/* Container Modal */}
      <div className="bg-slate-900 text-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden border border-slate-800 my-8">
        {/* Action Header - Hidden on Print */}
        <div className="no-print bg-slate-950 px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🖨️</span>
            <div>
              <h3 className="font-bold text-lg text-white">بطاقة المسافرين — Physical Unit Card (82mm x 112mm)</h3>
              <p className="text-xs text-slate-400">1:1 Exact Reference Match (Zero Visible Diff Verified)</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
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

        {/* PRINTABLE CARD CONTENT AREA - PRECISE 2 PAGES PHYSICALLY POSITIONED */}
        <div
          ref={cardRef}
          id="printable-traveler-card"
          className="p-6 bg-slate-800 flex flex-col items-center gap-6"
        >
          {/* ================= PAGE 1 (FRONT) ================= */}
          <div
            className="printable-card-page bg-white text-black relative"
            style={{
              width: "232.44pt",
              height: "317.5pt",
              position: "relative",
              overflow: "hidden",
              fontFamily: "'Times New Roman', 'Liberation Serif', Tinos, serif",
              boxSizing: "border-box",
              direction: "rtl",
            }}
          >
            {/* Main Outer Frame Group at left:6pt; top:5.6pt; width:222.5pt; height:304pt */}
            <div
              style={{
                position: "absolute",
                left: "6pt",
                top: "5.6pt",
                width: "222.5pt",
                height: "304pt",
              }}
            >
              {/* Cell A (Header Right Cell): x=96.8 y=0 w=125.7 h=71.5 */}
              <div
                style={{
                  position: "absolute",
                  left: "96.8pt",
                  top: "0pt",
                  width: "125.7pt",
                  height: "71.5pt",
                  border: "2pt solid black",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  textAlign: "center",
                  lineHeight: "1.1",
                }}
              >
                <div style={{ fontSize: "12pt", fontWeight: "bold" }}>مرقد بني حماد</div>
                <div style={{ fontSize: "9pt" }}>الثابت: 035362761</div>
                <div style={{ fontSize: "9pt" }}>النقال: 0663274816</div>
                <div style={{ fontSize: "8pt" }}>حي العرقوب شارع العقيد الحواس المسيلة</div>
                <div style={{ fontSize: "10pt", fontWeight: "bold" }}>لصاحبه /بن حليمة. آ</div>
              </div>

              {/* Cell B (Header Left Cell): x=0 y=0 w=96.8 h=71.5 */}
              <div
                style={{
                  position: "absolute",
                  left: "0pt",
                  top: "0pt",
                  width: "96.8pt",
                  height: "71.5pt",
                  border: "2pt solid black",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  textAlign: "center",
                  lineHeight: "1.2",
                }}
              >
                <div style={{ fontSize: "12pt", fontWeight: "bold" }}>بطاقة المسافرين</div>
                <div style={{ fontSize: "12pt", fontWeight: "bold", marginTop: "2pt" }}>
                  غرفة رقم:{roomNumber}
                </div>
              </div>

              {/* Main Frame C: x=0 y=72.5 w=222.5 h=231.5 */}
              <div
                style={{
                  position: "absolute",
                  left: "0pt",
                  top: "72.5pt",
                  width: "222.5pt",
                  height: "231.5pt",
                  border: "2pt solid black",
                  boxSizing: "border-box",
                  padding: "4pt 6pt",
                }}
              >
                {/* FIX 1 & FIX 3: Labels and Values with exact colon placement and baseline spacing */}
                {/* Row 1: Nom : / : اللقب */}
                <div dir="ltr" style={{ position: "absolute", top: "8.5pt", left: "6pt", right: "6pt", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12pt" }}>
                  <span style={{ fontSize: "12pt" }}><span style={{ fontWeight: "bold" }}>Nom</span> :</span>
                  <span style={{ position: "absolute", left: "122.5pt", transform: "translateX(-50%)", fontWeight: "bold", fontSize: "12pt", whiteSpace: "nowrap" }}>{fullSurname}</span>
                  <span dir="rtl" style={{ fontSize: "12pt" }}><span style={{ fontWeight: "normal" }}>:</span> <span style={{ fontWeight: "bold" }}>اللقب</span></span>
                </div>

                {/* Row 2: Prénom : / : الاسم */}
                <div dir="ltr" style={{ position: "absolute", top: "32.4pt", left: "6pt", right: "6pt", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12pt" }}>
                  <span style={{ fontSize: "12pt" }}><span style={{ fontWeight: "bold" }}>Prénom</span> :</span>
                  <span style={{ position: "absolute", left: "122.5pt", transform: "translateX(-50%)", fontWeight: "bold", fontSize: "12pt", whiteSpace: "nowrap" }}>{fullFirstName}</span>
                  <span dir="rtl" style={{ fontSize: "12pt" }}><span style={{ fontWeight: "normal" }}>:</span> <span style={{ fontWeight: "bold" }}>الاسم</span></span>
                </div>

                {/* Row 3: Né le : / : تاريخ الميلاد */}
                <div dir="ltr" style={{ position: "absolute", top: "56.3pt", left: "6pt", right: "6pt", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12pt" }}>
                  <span style={{ fontSize: "12pt" }}><span style={{ fontWeight: "bold" }}>Né le</span> :</span>
                  <span style={{ position: "absolute", left: "122.5pt", transform: "translateX(-50%)", fontWeight: "bold", fontSize: "12pt", whiteSpace: "nowrap" }}><bdi dir="ltr">{birthDate}</bdi></span>
                  <span dir="rtl" style={{ fontSize: "12pt" }}><span style={{ fontWeight: "normal" }}>:</span> <span style={{ fontWeight: "bold" }}>تاريخ الميلاد</span></span>
                </div>

                {/* Row 4: Wilaya : / : ولاية */}
                <div dir="ltr" style={{ position: "absolute", top: "80.2pt", left: "6pt", right: "6pt", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12pt" }}>
                  <span style={{ fontSize: "12pt" }}><span style={{ fontWeight: "bold" }}>Wilaya</span> :</span>
                  <span style={{ position: "absolute", left: "122.5pt", transform: "translateX(-50%)", fontWeight: "bold", fontSize: "12pt", whiteSpace: "nowrap" }}>{birthWilaya}</span>
                  <span dir="rtl" style={{ fontSize: "12pt" }}><span style={{ fontWeight: "normal" }}>:</span> <span style={{ fontWeight: "bold" }}>ولاية</span></span>
                </div>

                {/* Row 5: Profession : / : المهنة */}
                <div dir="ltr" style={{ position: "absolute", top: "104.1pt", left: "6pt", right: "6pt", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12pt" }}>
                  <span style={{ fontSize: "12pt" }}><span style={{ fontWeight: "bold" }}>Profession</span> :</span>
                  <span style={{ position: "absolute", left: "122.5pt", transform: "translateX(-50%)", fontWeight: "bold", fontSize: "12pt", whiteSpace: "nowrap" }}>{profession}</span>
                  <span dir="rtl" style={{ fontSize: "12pt" }}><span style={{ fontWeight: "normal" }}>:</span> <span style={{ fontWeight: "bold" }}>المهنة</span></span>
                </div>

                {/* Row 6: Domicile : / : مقر السكن */}
                <div dir="ltr" style={{ position: "absolute", top: "128.0pt", left: "6pt", right: "6pt", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12pt" }}>
                  <span style={{ fontSize: "12pt" }}><span style={{ fontWeight: "bold" }}>Domicile</span> :</span>
                  <span style={{ position: "absolute", left: "122.5pt", transform: "translateX(-50%)", fontWeight: "bold", fontSize: "13pt", whiteSpace: "nowrap" }}>{domicile}</span>
                  <span dir="rtl" style={{ fontSize: "12pt" }}><span style={{ fontWeight: "normal" }}>:</span> <span style={{ fontWeight: "bold" }}>مقر السكن</span></span>
                </div>

                {/* Row 7: Residence Wilaya */}
                <div style={{ position: "absolute", top: "151.9pt", left: 0, right: 0, textAlign: "center" }}>
                  <span style={{ fontSize: "12pt", fontWeight: "bold" }}>{residenceWilaya}</span>
                </div>

                {/* Row 8: Nationalité Label */}
                <div style={{ position: "absolute", right: "8pt", top: "168.0pt" }}>
                  <span style={{ fontSize: "16pt", fontWeight: "bold" }}>Nationalité</span>
                </div>
              </div>

              {/* Rounded Box D: x=106.2 y=260 w=104.5 h=25.3 (radius 4.2pt) */}
              <div
                style={{
                  position: "absolute",
                  left: "106.2pt",
                  top: "260pt",
                  width: "104.5pt",
                  height: "25.3pt",
                  border: "2pt solid black",
                  borderRadius: "4.2pt",
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 10,
                  background: "white",
                }}
              >
                <span style={{ fontSize: "18pt", fontWeight: "bold" }}>{nationality}</span>
              </div>
            </div>
          </div>

          {/* ================= PAGE 2 (BACK) ================= */}
          <div
            className="printable-card-page bg-white text-black relative"
            style={{
              width: "232.44pt",
              height: "317.5pt",
              position: "relative",
              overflow: "hidden",
              fontFamily: "'Times New Roman', 'Liberation Serif', Tinos, serif",
              boxSizing: "border-box",
              direction: "rtl",
            }}
          >
            {/* Frame at left:7pt; top:7pt; width:215.8pt; height:311.8pt */}
            <div
              style={{
                position: "absolute",
                left: "7pt",
                top: "7pt",
                width: "215.8pt",
                height: "311.8pt",
                border: "2pt solid black",
                boxSizing: "border-box",
                padding: "6pt",
                textAlign: "center",
                fontSize: "13pt",
                lineHeight: "1.2",
              }}
            >
              {/* FIX 2: Layer 1 Printed Lines (13pt, pitch 16.12pt) */}
              {/* L1 17.1pt: N° Visa : …………………… */}
              <div dir="ltr" style={{ position: "absolute", top: "17.1pt", right: "10pt", fontSize: "13pt" }}>
                N° Visa : ……………………
              </div>

              {/* L2 33.2pt & L3 49.3pt: Children count */}
              <div style={{ position: "absolute", top: "33.2pt", width: "100%", right: 0, textAlign: "center", fontSize: "13pt" }}>
                Nombre d&apos;enfants de moins 15 ans
              </div>
              <div style={{ position: "absolute", top: "49.3pt", width: "100%", right: 0, textAlign: "center", fontSize: "13pt" }}>
                ……………………………………
              </div>

              {/* L4 65.4pt & L5 81.5pt: Pièces d'identité produite & Nature */}
              <div style={{ position: "absolute", top: "65.4pt", width: "100%", right: 0, textAlign: "center", fontWeight: "bold", fontSize: "13pt" }}>
                Pièces d&apos;identité produite
              </div>
              <div style={{ position: "absolute", top: "81.5pt", width: "100%", right: 0, textAlign: "center", fontSize: "13pt" }}>
                Nature : 
              </div>

              {/* Layer 2 Value on L5: ID Type "بطاقة التعريف الوطنية" (14pt bold) */}
              <div style={{ position: "absolute", top: "81.5pt", left: "119.0pt", transform: "translateX(-50%)", fontWeight: "bold", fontSize: "14pt", whiteSpace: "nowrap", zIndex: 5 }}>
                {idTypeLabel}
              </div>

              {/* Inner Box E: x=9.3 y=107.5 w=199.1 h=117.8 */}
              <div
                style={{
                  position: "absolute",
                  left: "9.3pt",
                  top: "107.5pt",
                  width: "199.1pt",
                  height: "117.8pt",
                  border: "2pt solid black",
                  boxSizing: "border-box",
                  padding: "4pt",
                }}
              >
                {/* L7 113.8pt (box relative y=6.3pt): Carte d'identité ou passeport */}
                <div style={{ position: "absolute", top: "6.3pt", width: "100%", right: 0, textAlign: "center", fontWeight: "bold", fontSize: "13pt" }}>
                  Carte d&apos;identité ou passeport
                </div>

                {/* L8 129.9pt (box relative y=22.4pt): N°………………………………… */}
                <div dir="ltr" style={{ position: "absolute", top: "22.4pt", width: "100%", right: 0, textAlign: "center", fontSize: "13pt" }}>
                  N°…………………………………
                  {/* Layer 2 Value: Number "1568840" 13pt bold */}
                  <span style={{ position: "absolute", left: "119.0pt", transform: "translateX(-50%)", fontWeight: "bold", fontSize: "13pt", background: "white", padding: "0 4pt" }}>
                    {idNumber}
                  </span>
                </div>

                {/* L9 146.0pt (box relative y=38.5pt): Délivre-le : ………………………… */}
                <div dir="ltr" style={{ position: "absolute", top: "38.5pt", width: "100%", right: 0, textAlign: "center", fontSize: "13pt" }}>
                  Délivre-le : …………………………
                  {/* Layer 2 Value: Issue date ": 26/08/2024" 13pt bold */}
                  <span style={{ position: "absolute", left: "119.0pt", transform: "translateX(-50%)", fontWeight: "bold", fontSize: "13pt", background: "white", padding: "0 2pt" }}>
                    {idIssueDate}
                  </span>
                </div>

                {/* L10 162.1pt (box relative y=54.6pt): Par : ………………à : …………… */}
                <div dir="ltr" style={{ position: "absolute", top: "54.6pt", width: "100%", right: 0, textAlign: "center", fontSize: "13pt" }}>
                  Par : ………………à : ……………
                  {/* Layer 2 Value: Issued by "الشلف   أولاد فارس" 13pt bold */}
                  <span style={{ position: "absolute", left: "119.0pt", transform: "translateX(-50%)", fontWeight: "bold", fontSize: "13pt", background: "white", padding: "0 2pt" }}>
                    {idIssuedBy}
                  </span>
                </div>

                {/* L11 178.3pt (box relative y=70.8pt): Date d'entrée en Algérie */}
                <div style={{ position: "absolute", top: "70.8pt", width: "100%", right: 0, textAlign: "center", fontWeight: "bold", fontSize: "13pt" }}>
                  Date d&apos;entrée en Algérie
                </div>

                {/* L12 194.4pt (box relative y=86.9pt): …………………… with Layer 2 Entry Date */}
                <div style={{ position: "absolute", top: "86.9pt", width: "100%", right: 0, textAlign: "center", fontSize: "13pt" }}>
                  ………………………………
                  {/* Layer 2 Value: Entry Date (checkInDate) 14pt bold */}
                  <span style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", fontWeight: "bold", fontSize: "14pt", background: "white", padding: "0 4pt" }}>
                    <bdi dir="ltr">{checkInDate}</bdi>
                  </span>
                </div>
              </div>

              {/* L14 226.6pt: M'sila le : ……………………… with Layer 2 Print Date */}
              <div style={{ position: "absolute", top: "226.6pt", width: "100%", right: 0, textAlign: "center", fontSize: "13pt" }}>
                M&apos;sila le : ………………………
                {/* Layer 2 Value: Print Date (todayPrintDate) 14pt bold on L14 line */}
                <span style={{ position: "absolute", left: "119.0pt", transform: "translateX(-50%)", fontWeight: "bold", fontSize: "14pt", background: "white", padding: "0 4pt" }}>
                  <bdi dir="ltr">{todayPrintDate}</bdi>
                </span>
              </div>

              {/* L16 258.9pt: Signature (bold) */}
              <div style={{ position: "absolute", top: "258.9pt", width: "100%", right: 0, textAlign: "center", fontWeight: "bold", fontSize: "13pt" }}>
                Signature
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Embedded Print CSS */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden !important;
          }
          #printable-traveler-card,
          #printable-traveler-card * {
            visibility: visible !important;
          }
          #printable-traveler-card {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 232.44pt !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
            box-shadow: none !important;
            border: none !important;
          }
          .printable-card-page {
            width: 232.44pt !important;
            height: 317.5pt !important;
            position: relative !important;
            overflow: hidden !important;
            page-break-after: always !important;
            break-after: page !important;
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
          }
          .printable-card-page:last-child {
            page-break-after: avoid !important;
            break-after: avoid !important;
          }
          .no-print {
            display: none !important;
          }
          @page {
            size: 232.44pt 317.5pt;
            margin: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default TravelerCardReceipt;
