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
  NATIONAL_ID: "بطاقة التعريف الوطنية",
  PASSPORT: "جواز السفر",
  DRIVING_LICENSE: "رخصة القيادة",
  RESIDENCE_CARD: "بطاقة الإقامة",
  OTHER: "وثيقة أخرى",
};

const MARITAL_STATUS_LABELS_AR: Record<MaritalStatus, string> = {
  SINGLE: "أعزب",
  MARRIED: "متزوج(ة)",
  DIVORCED: "مطلق(ة)",
  WIDOWED: "أرمل(ة)",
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
              <h3 className="font-bold text-lg text-white">بطاقة المسافرين — Fiche Voyageur</h3>
              <p className="text-xs text-slate-400">معاينة وتنزيل/طباعة الوثيقة الرسمية</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-900/30 transition-all duration-200 flex items-center gap-2 text-sm"
            >
              <span>🖨️</span>
              <span>طباعة الوثيقة (Print A4)</span>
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

        {/* PRINTABLE CARD CONTENT AREA */}
        <div
          ref={cardRef}
          id="printable-traveler-card"
          className="p-8 sm:p-12 text-black bg-white font-serif leading-relaxed dir-rtl text-right"
          dir="rtl"
        >
          {/* Header section matching official document layout */}
          <div className="border-b-2 border-black pb-4 mb-6">
            <div className="flex justify-between items-start">
              {/* Left Column: Republic info */}
              <div className="text-xs leading-tight text-right space-y-1 font-sans">
                <p className="font-bold">الجمهورية الجزائرية الديمقراطية الشعبية</p>
                <p>وزارة الداخلية والجماعات المحلية</p>
                <p>ولاية المسيلة</p>
              </div>

              {/* Center/Right Logo & Hotel Header */}
              <div className="flex items-center gap-4 text-center">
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
                    <bdi dir="ltr" className="font-mono">039 96 34 82</bdi>
                    <span> / النقال: </span>
                    <bdi dir="ltr" className="font-mono">0557 74 02 13</bdi>
                  </p>
                </div>
              </div>
            </div>

            {/* Document Title Banner */}
            <div className="mt-6 pt-3 border-t border-gray-300 flex justify-between items-center bg-gray-50 px-4 py-2 rounded">
              <h2 className="text-xl font-extrabold text-black font-serif underline decoration-2 underline-offset-4">
                بطاقة المسافرين
              </h2>
              <div className="text-lg font-bold border-2 border-black px-4 py-1 bg-white">
                غرفة رقم : <bdi dir="ltr" className="dir-ltr font-mono">{roomNumber || "—"}</bdi>
              </div>
            </div>
          </div>

          {/* Form Fields Grid */}
          <div className="space-y-3 text-base">
            <div className="grid grid-cols-2 gap-4 border-b border-gray-300 pb-2">
              <div>
                <span className="font-bold ml-2">اللقب :</span>
                <span className="font-semibold text-black">{client.lastName || "—"}</span>
              </div>
              <div>
                <span className="font-bold ml-2">الاسم :</span>
                <span className="font-semibold text-black">{client.firstName || "—"}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-b border-gray-300 pb-2">
              <div>
                <span className="font-bold ml-2">تاريخ الميلاد :</span>
                <bdi dir="ltr" className="dir-ltr font-mono">{client.dateOfBirth || "—"}</bdi>
              </div>
              <div>
                <span className="font-bold ml-2">مكان الميلاد :</span>
                <span>{client.placeOfBirth || "—"}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-b border-gray-300 pb-2">
              <div>
                <span className="font-bold ml-2">الولاية :</span>
                <span>{client.wilaya || "—"}</span>
              </div>
              <div>
                <span className="font-bold ml-2">البلدية :</span>
                <span>{client.commune || "—"}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-b border-gray-300 pb-2">
              <div>
                <span className="font-bold ml-2">المهنة :</span>
                <span>{client.profession || "—"}</span>
              </div>
              <div>
                <span className="font-bold ml-2">الجنسية :</span>
                <span>{client.nationality || "الجزائرية"}</span>
              </div>
            </div>

            <div className="border-b border-gray-300 pb-2">
              <span className="font-bold ml-2">مقر السكن (العنوان) :</span>
              <span>{client.address || "—"}</span>
            </div>

            <div className="grid grid-cols-2 gap-4 border-b border-gray-300 pb-2">
              <div>
                <span className="font-bold ml-2">الحالة العائلية :</span>
                <span className="font-semibold">{formattedMaritalStatus}</span>
              </div>
              <div>
                <span className="font-bold ml-2">رقم الهاتف :</span>
                <bdi dir="ltr" className="dir-ltr font-mono">{client.phone || "—"}</bdi>
              </div>
            </div>

            {/* Document Details */}
            <div className="bg-gray-50 p-3 rounded-lg border border-gray-300 my-2 space-y-2">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="font-bold ml-2">طبيعة وثيقة اثبات الشخصية :</span>
                  <span>{formattedDocType}</span>
                </div>
                <div>
                  <span className="font-bold ml-2">رقم الوثيقة :</span>
                  <bdi dir="ltr" className="dir-ltr font-mono font-bold text-black">{client.documentNumber || "—"}</bdi>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="font-bold ml-2">تاريخ الصدور :</span>
                  <bdi dir="ltr" className="dir-ltr font-mono">{client.documentIssueDate || "—"}</bdi>
                </div>
                <div>
                  <span className="font-bold ml-2">مكان الصدور :</span>
                  <span>{client.documentIssuePlace || "—"}</span>
                </div>
              </div>
            </div>

            {/* Family Book Details (If married or provided) */}
            <div className="border-b border-gray-300 pb-2">
              <span className="font-bold ml-2">دفتر عائلي رقم وبتاريخ :</span>
              <bdi dir="ltr" className="dir-ltr font-mono">{client.familyBookNumber || "—"}</bdi>
            </div>

            {/* Children Details */}
            <div className="border-b border-gray-300 pb-2">
              <span className="font-bold ml-2">مرافق بأطفال أقل من 15 سنة (العدد والأسماء) :</span>
              <span>{stay?.childrenUnder15 || "لا يوجد"}</span>
            </div>

            {/* Visa / Foreigner details if provided */}
            {(stay?.visaNumber || stay?.entryDateToAlgeria) && (
              <div className="grid grid-cols-2 gap-4 border-b border-gray-300 pb-2 bg-amber-50/50 p-2 rounded">
                <div>
                  <span className="font-bold ml-2">رقم التأشيرة :</span>
                  <bdi dir="ltr" className="dir-ltr font-mono">{stay?.visaNumber || "—"}</bdi>
                </div>
                <div>
                  <span className="font-bold ml-2">تاريخ الدخول للجزائر :</span>
                  <bdi dir="ltr" className="dir-ltr font-mono">{stay?.entryDateToAlgeria || "—"}</bdi>
                </div>
              </div>
            )}

            {/* Stay Dates */}
            <div className="grid grid-cols-2 gap-4 border-t-2 border-black pt-3 mt-4">
              <div>
                <span className="font-bold ml-2">تاريخ الدخول (الوصول) :</span>
                <bdi dir="ltr" className="dir-ltr font-mono font-bold text-black">{formattedCheckIn}</bdi>
              </div>
              <div>
                <span className="font-bold ml-2">تاريخ الخروج (المغادرة) :</span>
                <bdi dir="ltr" className="dir-ltr font-mono font-bold text-black">{formattedCheckOut}</bdi>
              </div>
            </div>
          </div>

          {/* Signature Boxes */}
          <div className="mt-8 pt-4 border-t border-gray-400">
            <div className="flex justify-between items-start text-sm font-bold">
              <div className="text-right">
                <p>المسيلة في : {todayDate}</p>
                <p className="mt-2 text-center underline">توقيع المسافر</p>
                <div className="w-48 h-20 border border-dashed border-gray-400 mt-2 rounded bg-gray-50/30"></div>
              </div>

              <div className="text-center">
                <p className="opacity-0">المسيلة في :</p>
                <p className="mt-2 text-center underline">توقيع وختم المرقد</p>
                <div className="w-48 h-20 border border-dashed border-gray-400 mt-2 rounded bg-gray-50/30"></div>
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
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            height: auto !important;
            margin: 0 !important;
            padding: 15mm !important;
            background: white !important;
            color: black !important;
            box-shadow: none !important;
            border: none !important;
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
