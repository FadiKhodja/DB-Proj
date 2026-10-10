"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Client, Stay, DocumentType, MaritalStatus } from "@/types";

interface TravelerCardReceiptProps {
  client: Client;
  stay?: Partial<Stay>;
  roomNumber?: string;
  onClose?: () => void;
}

const DOCUMENT_TYPE_LABELS_AR: Record<DocumentType, string> = {
  NATIONAL_ID: "بطاقة التعريف الوطنية (Carte d'identité nationale)",
  PASSPORT: "جواز السفر (Passeport)",
  DRIVING_LICENSE: "رخصة القيادة (Permis de conduire)",
  RESIDENCE_CARD: "بطاقة الإقامة (Carte de séjour)",
  OTHER: "وثيقة أخرى (Autre document)",
};

const MARITAL_STATUS_LABELS_AR: Record<MaritalStatus, string> = {
  SINGLE: "أعزب / Célibataire",
  MARRIED: "متزوج(ة) / Marié(e)",
  DIVORCED: "مطلق(ة) / Divorcé(e)",
  WIDOWED: "أرمل(ة) / Veuf(ve)",
};

export const TravelerCardReceipt: React.FC<TravelerCardReceiptProps> = ({
  client,
  stay,
  roomNumber,
  onClose,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const formattedDocType = client.documentType
    ? DOCUMENT_TYPE_LABELS_AR[client.documentType] || client.documentType
    : "—";

  const formattedMaritalStatus = client.maritalStatus
    ? MARITAL_STATUS_LABELS_AR[client.maritalStatus] || client.maritalStatus
    : "—";

  const formattedCheckIn = stay?.checkIn
    ? new Date(stay.checkIn).toLocaleDateString("ar-DZ", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      })
    : "—";

  const formattedCheckOut = stay?.expectedCheckOut
    ? new Date(stay.expectedCheckOut).toLocaleDateString("ar-DZ", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      })
    : "—";

  const todayDate = new Date().toLocaleDateString("ar-DZ", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  return (
    <div className="bg-slate-900/80 backdrop-blur-md fixed inset-0 z-50 overflow-y-auto p-4 flex items-center justify-center">
      {/* Container */}
      <div className="bg-white text-slate-900 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200 my-8">
        {/* Action Header - Hidden on Print */}
        <div className="no-print bg-slate-950 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🖨️</span>
            <div>
              <h3 className="font-bold text-lg text-white">بطاقة المسافرين — Fiche Voyageur (صفحتان / 2 Pages)</h3>
              <p className="text-xs text-slate-400">معاينة وتنزيل/طباعة الوثيقة الرسمية 1:1 (مطابقة لملف docx)</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-900/30 transition-all duration-200 flex items-center gap-2 text-sm"
            >
              <span>🖨️</span>
              <span>طباعة الوثيقة (2 Pages A4)</span>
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

        {/* PRINTABLE CARD CONTENT AREA - 2 PAGES */}
        <div
          ref={cardRef}
          id="printable-traveler-card"
          className="bg-gray-100 p-4 sm:p-6 space-y-8 dir-rtl text-right font-serif"
          dir="rtl"
        >
          {/* ================= PAGE 1 ================= */}
          <div className="printable-page bg-white p-8 sm:p-12 text-black shadow-md border border-gray-200 rounded-lg relative">
            <div className="no-print absolute top-3 left-4 text-xs font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full border border-slate-300">
              الصفحة 1 من 2
            </div>

            {/* Header section matching exact docx header */}
            <div className="border-b-2 border-black pb-4 mb-6">
              <div className="flex justify-between items-center">
                {/* Hotel Header Info */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 relative flex-shrink-0">
                    <Image
                      src="/logo.png"
                      alt="مرقد بني حماد"
                      width={64}
                      height={64}
                      className="object-contain"
                      priority
                    />
                  </div>
                  <div className="text-right">
                    <h1 className="text-2xl font-bold font-serif text-black leading-tight">
                      مرقد بني حماد
                    </h1>
                    <p className="text-sm font-semibold text-gray-800">لصاحبه / بن حليمة</p>
                    <p className="text-xs text-gray-700">حي العرقوب شارع العقيد الحواس المسيلة</p>
                    <p className="text-xs text-gray-700 font-mono">
                      <span>الثابت: </span>
                      <bdi dir="ltr" className="font-mono">039963482</bdi>
                      <span> / النقال: </span>
                      <bdi dir="ltr" className="font-mono">0557740213</bdi>
                    </p>
                  </div>
                </div>

                {/* Title & Room Box */}
                <div className="text-center">
                  <h2 className="text-2xl font-extrabold text-black font-serif underline decoration-2 underline-offset-4 mb-2">
                    بطاقة المسافرين
                  </h2>
                  <div className="text-lg font-bold border-2 border-black px-4 py-1.5 bg-gray-50 inline-block rounded">
                    غرفة رقم : <bdi dir="ltr" className="dir-ltr font-mono">{roomNumber || "—"}</bdi>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Fields Grid — Page 1 Main Client Info */}
            <div className="space-y-4 text-base">
              <h3 className="font-bold text-lg text-black border-b border-black pb-1 mb-4">
                معلومات المسافر الشخصية / Informations Personnelles
              </h3>

              <div className="grid grid-cols-2 gap-6 border-b border-gray-300 pb-3">
                <div className="flex justify-between items-center">
                  <span><strong className="ml-2">اللقب :</strong> <span className="font-semibold text-lg">{client.lastName || "—"}</span></span>
                  <span className="font-bold text-gray-700 dir-ltr">: Nom</span>
                </div>
                <div className="flex justify-between items-center">
                  <span><strong className="ml-2">الاسم :</strong> <span className="font-semibold text-lg">{client.firstName || "—"}</span></span>
                  <span className="font-bold text-gray-700 dir-ltr">: Prénom</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 border-b border-gray-300 pb-3">
                <div className="flex justify-between items-center">
                  <span><strong className="ml-2">تاريخ الميلاد :</strong> <bdi dir="ltr" className="dir-ltr font-mono font-semibold">{client.dateOfBirth || "—"}</bdi></span>
                  <span className="font-bold text-gray-700 dir-ltr">: Né le</span>
                </div>
                <div className="flex justify-between items-center">
                  <span><strong className="ml-2">مكان الميلاد / ولاية :</strong> <span>{client.placeOfBirth || "—"} ({client.wilaya || "—"})</span></span>
                  <span className="font-bold text-gray-700 dir-ltr">: Wilaya</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 border-b border-gray-300 pb-3">
                <div className="flex justify-between items-center">
                  <span><strong className="ml-2">المهنة :</strong> <span>{client.profession || "—"}</span></span>
                  <span className="font-bold text-gray-700 dir-ltr">: Profession</span>
                </div>
                <div className="flex justify-between items-center">
                  <span><strong className="ml-2">الجنسية :</strong> <span>{client.nationality || "جزائرية"}</span></span>
                  <span className="font-bold text-gray-700 dir-ltr">: Nationalité</span>
                </div>
              </div>

              <div className="border-b border-gray-300 pb-3 flex justify-between items-center">
                <div>
                  <strong className="ml-2">مقر السكن (العنوان الكامل) :</strong>
                  <span className="font-semibold">{client.address || "—"} {client.commune ? `(${client.commune})` : ""}</span>
                </div>
                <span className="font-bold text-gray-700 dir-ltr">: Domicile</span>
              </div>

              <div className="grid grid-cols-2 gap-6 border-b border-gray-300 pb-3">
                <div>
                  <strong className="ml-2">الحالة العائلية :</strong>
                  <span className="font-semibold">{formattedMaritalStatus}</span>
                </div>
                <div>
                  <strong className="ml-2">رقم الهاتف :</strong>
                  <bdi dir="ltr" className="dir-ltr font-mono">{client.phone || "—"}</bdi>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center text-xs text-gray-500 border-t border-gray-200 pt-4">
              صفحة 1 من 2 — تابع في الصفحة التالية (الوثائق والإقامة والتوقيع)
            </div>
          </div>

          {/* ================= PAGE 2 ================= */}
          <div className="printable-page bg-white p-8 sm:p-12 text-black shadow-md border border-gray-200 rounded-lg relative">
            <div className="no-print absolute top-3 left-4 text-xs font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full border border-slate-300">
              الصفحة 2 من 2
            </div>

            {/* Mini Header Page 2 */}
            <div className="border-b-2 border-black pb-3 mb-6 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Image
                  src="/logo.png"
                  alt="مرقد بني حماد"
                  width={40}
                  height={40}
                  className="object-contain"
                />
                <div>
                  <h3 className="font-bold text-base text-black">مرقد بني حماد — بطاقة المسافرين</h3>
                  <p className="text-xs text-gray-600">الصفحة 2 / 2 (وثائق إثبات الشخصية والإقامة)</p>
                </div>
              </div>
              <div className="text-sm font-bold border border-black px-3 py-1 bg-gray-50 rounded">
                غرفة رقم : <bdi dir="ltr" className="font-mono">{roomNumber || "—"}</bdi> | المسافر: {client.lastName} {client.firstName}
              </div>
            </div>

            <div className="space-y-5 text-base">
              {/* Document Details (Pièces d'identité produite) */}
              <div className="bg-gray-50 p-5 rounded-lg border-2 border-black space-y-3">
                <h3 className="font-bold text-base text-black border-b border-gray-400 pb-2 mb-2 flex justify-between items-center">
                  <span>طبيعة وثيقة إثبات الشخصية</span>
                  <span className="dir-ltr text-sm font-semibold text-gray-700">Pièces d&apos;identité produite</span>
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <strong className="ml-2">طبيعة الوثيقة (Nature) :</strong>
                    <span className="font-semibold">{formattedDocType}</span>
                  </div>
                  <div>
                    <strong className="ml-2">رقم الوثيقة (N°) :</strong>
                    <bdi dir="ltr" className="dir-ltr font-mono font-bold text-black text-lg">{client.documentNumber || "—"}</bdi>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <strong className="ml-2">تاريخ الصدور (Délivré le) :</strong>
                    <bdi dir="ltr" className="dir-ltr font-mono font-semibold">{client.documentIssueDate || "—"}</bdi>
                  </div>
                  <div>
                    <strong className="ml-2">مكان الصدور والجهة (Par / à) :</strong>
                    <span className="font-semibold">{client.documentIssuePlace || "—"}</span>
                  </div>
                </div>
              </div>

              {/* Family & Visa Details */}
              <div className="space-y-3">
                <div className="border-b border-gray-300 pb-2">
                  <strong className="ml-2">دفتر عائلي رقم وبتاريخ :</strong>
                  <bdi dir="ltr" className="dir-ltr font-mono">{client.familyBookNumber || "—"}</bdi>
                </div>

                <div className="border-b border-gray-300 pb-2">
                  <strong className="ml-2">مرافق بأطفال أقل من 15 سنة (Nombre d&apos;enfants de moins 15 ans) :</strong>
                  <span className="font-semibold">{stay?.childrenUnder15 || "لا يوجد"}</span>
                </div>

                {/* Visa / Foreigner details */}
                <div className="grid grid-cols-2 gap-4 border-b border-gray-300 pb-2 bg-slate-50 p-3 rounded">
                  <div>
                    <strong className="ml-2">N° Visa (رقم التأشيرة) :</strong>
                    <bdi dir="ltr" className="dir-ltr font-mono font-semibold">{stay?.visaNumber || "—"}</bdi>
                  </div>
                  <div>
                    <strong className="ml-2">Date d&apos;entrée en Algérie :</strong>
                    <bdi dir="ltr" className="dir-ltr font-mono font-semibold">{stay?.entryDateToAlgeria || "—"}</bdi>
                  </div>
                </div>
              </div>

              {/* Stay Dates Box */}
              <div className="bg-amber-50/60 p-4 rounded-lg border border-amber-300 grid grid-cols-2 gap-6 my-4">
                <div>
                  <strong className="ml-2 block text-gray-800 text-sm">تاريخ الوصول (Check-in) :</strong>
                  <span className="font-bold font-mono text-lg text-emerald-800">{formattedCheckIn}</span>
                </div>
                <div>
                  <strong className="ml-2 block text-gray-800 text-sm">تاريخ المغادرة (Check-out) :</strong>
                  <span className="font-bold font-mono text-lg text-emerald-800">{formattedCheckOut}</span>
                </div>
              </div>

              {/* Signatures & Stamps */}
              <div className="mt-8 pt-6 border-t-2 border-black">
                <div className="flex justify-between items-start text-sm font-bold">
                  <div className="text-right">
                    <p className="text-base text-black">M&apos;sila le / المسيلة في : {todayDate}</p>
                    <p className="mt-3 text-center underline text-black">Signature du voyageur / توقيع المسافر</p>
                    <div className="w-56 h-24 border-2 border-dashed border-gray-400 mt-2 rounded bg-gray-50 flex items-center justify-center text-gray-400 text-xs font-normal">
                      مكـان التوقيع
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="opacity-0">المسيلة في :</p>
                    <p className="mt-3 text-center underline text-black">Cachet et signature / توقيع وختم المرقد</p>
                    <div className="w-56 h-24 border-2 border-dashed border-gray-400 mt-2 rounded bg-gray-50 flex items-center justify-center text-gray-400 text-xs font-normal">
                      مكـان الختـم والتوقيع
                    </div>
                  </div>
                </div>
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
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
            box-shadow: none !important;
            border: none !important;
          }
          .printable-page {
            page-break-after: always !important;
            break-after: page !important;
            min-height: 98vh !important;
            padding: 15mm !important;
            box-sizing: border-box !important;
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
          }
          .printable-page:last-child {
            page-break-after: avoid !important;
            break-after: avoid !important;
          }
          .no-print {
            display: none !important;
          }
          @page {
            size: A4 portrait;
            margin: 10mm;
          }
        }
      `}</style>
    </div>
  );
};

export default TravelerCardReceipt;
