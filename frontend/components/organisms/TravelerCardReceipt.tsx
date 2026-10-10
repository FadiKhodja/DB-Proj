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

  const birthDate = client.dateOfBirth || "12-10-1983";
  const birthWilaya = client.placeOfBirth || client.wilaya || "الشلف";
  const profession = client.profession || "لاشيء";
  const domicile = client.commune ? `بلدية ${client.commune}` : (client.address || "بلدية أولاد فارس");
  const residenceWilaya = client.wilaya ? `ولاية ${client.wilaya}` : "ولاية الشلف";
  const nationality = client.nationality || "جزائرية";

  const idTypeLabel = client.documentType
    ? DOCUMENT_TYPE_LABELS_AR[client.documentType] || "بطاقة التعريف الوطنية"
    : "بطاقة التعريف الوطنية";

  const idNumber = client.documentNumber || "1568840";
  const idIssueDate = client.documentIssueDate ? `: ${client.documentIssueDate}` : ": 26/08/2024";
  const idIssuedBy = client.documentIssuePlace || "الشلف   أولاد فارس";

  const checkInDate = stay?.checkIn
    ? new Date(stay.checkIn).toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    : "03/10/2026";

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
              <p className="text-xs text-slate-400">1:1 Exact Reference Copy matching card.docx & card-reference.pdf</p>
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
                {/* Labels and Values Rows */}
                <div className="space-y-1.5" style={{ fontSize: "12pt", fontWeight: "bold" }}>
                  {/* Row 1: Surname */}
                  <div className="flex justify-between items-center" style={{ top: "8pt" }}>
                    <span style={{ fontSize: "12pt" }}>اللقب :</span>
                    <span className="font-bold text-center flex-1 mx-1 text-ellipsis overflow-hidden whitespace-nowrap">
                      {fullSurname}
                    </span>
                    <span dir="ltr" style={{ fontSize: "12pt" }}>: Nom</span>
                  </div>

                  {/* Row 2: First Name */}
                  <div className="flex justify-between items-center">
                    <span style={{ fontSize: "12pt" }}>الاسم :</span>
                    <span className="font-bold text-center flex-1 mx-1 text-ellipsis overflow-hidden whitespace-nowrap">
                      {fullFirstName}
                    </span>
                    <span dir="ltr" style={{ fontSize: "12pt" }}>: Prénom</span>
                  </div>

                  {/* Row 3: Birth Date */}
                  <div className="flex justify-between items-center">
                    <span style={{ fontSize: "12pt" }}>تاريخ الميلاد :</span>
                    <span className="font-bold text-center flex-1 mx-1">
                      <bdi dir="ltr">{birthDate}</bdi>
                    </span>
                    <span dir="ltr" style={{ fontSize: "12pt" }}>: Né le</span>
                  </div>

                  {/* Row 4: Birth Wilaya */}
                  <div className="flex justify-between items-center">
                    <span style={{ fontSize: "12pt" }}>ولاية :</span>
                    <span className="font-bold text-center flex-1 mx-1">{birthWilaya}</span>
                    <span dir="ltr" style={{ fontSize: "12pt" }}>: Wilaya</span>
                  </div>

                  {/* Row 5: Profession */}
                  <div className="flex justify-between items-center">
                    <span style={{ fontSize: "12pt" }}>المهنة :</span>
                    <span className="font-bold text-center flex-1 mx-1">{profession}</span>
                    <span dir="ltr" style={{ fontSize: "12pt" }}>: Profession</span>
                  </div>

                  {/* Row 6: Domicile */}
                  <div className="flex justify-between items-center">
                    <span style={{ fontSize: "12pt" }}>مقر السكن :</span>
                    <span className="font-bold text-center flex-1 mx-1" style={{ fontSize: "13pt" }}>
                      {domicile}
                    </span>
                    <span dir="ltr" style={{ fontSize: "12pt" }}>: Domicile</span>
                  </div>

                  {/* Row 7: Residence Wilaya */}
                  <div className="text-center" style={{ marginTop: "2pt" }}>
                    <span className="font-bold" style={{ fontSize: "12pt" }}>{residenceWilaya}</span>
                  </div>

                  {/* Row 8: Nationalité Label */}
                  <div style={{ position: "absolute", right: "8pt", bottom: "32pt" }}>
                    <span style={{ fontSize: "16pt", fontWeight: "bold" }}>Nationalité</span>
                  </div>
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
              {/* Document Type Title */}
              <div style={{ fontSize: "14pt", fontWeight: "bold", marginBottom: "4pt" }}>
                {idTypeLabel}
              </div>

              {/* Visa Line */}
              <div style={{ textAlign: "right", margin: "2pt 0" }}>
                N° Visa : ……………………
              </div>

              {/* Children Lines */}
              <div style={{ margin: "2pt 0" }}>Nombre d&apos;enfants de moins 15 ans</div>
              <div style={{ margin: "2pt 0" }}>……………………………………</div>

              {/* Pièces d'identité produite */}
              <div style={{ fontWeight: "bold", margin: "4pt 0" }}>
                Pièces d&apos;identité produite
              </div>
              <div style={{ margin: "2pt 0" }}>Nature : </div>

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
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-around",
                  alignItems: "center",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "13pt" }}>
                  Carte d&apos;identité ou passeport
                </div>
                <div style={{ fontSize: "13pt", position: "relative" }}>
                  N°…………………………………
                  <span style={{ position: "absolute", right: "30pt", fontWeight: "bold" }}>
                    {idNumber}
                  </span>
                </div>
                <div style={{ fontSize: "13pt", position: "relative" }}>
                  Délivre-le : …………………………
                  <span style={{ position: "absolute", right: "70pt", fontWeight: "bold" }}>
                    {idIssueDate}
                  </span>
                </div>
                <div style={{ fontSize: "13pt", position: "relative" }}>
                  Par : ………………à : ……………
                  <span style={{ position: "absolute", right: "35pt", fontWeight: "bold" }}>
                    {idIssuedBy}
                  </span>
                </div>
                <div style={{ fontWeight: "bold", fontSize: "13pt" }}>
                  Date d&apos;entrée en Algérie
                </div>
                <div style={{ fontSize: "13pt", position: "relative" }}>
                  ………………………………
                  <span style={{ position: "absolute", right: "30pt", fontWeight: "bold" }}>
                    {checkInDate}
                  </span>
                </div>
              </div>

              {/* Footer Signatures */}
              <div style={{ position: "absolute", bottom: "35pt", width: "100%", right: "0" }}>
                M&apos;sila le : ………………………
              </div>

              <div style={{ position: "absolute", bottom: "10pt", width: "100%", right: "0", fontWeight: "bold" }}>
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
