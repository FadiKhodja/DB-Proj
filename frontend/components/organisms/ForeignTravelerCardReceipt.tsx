"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Client, Stay } from "@/types";

interface ForeignTravelerCardReceiptProps {
  client: Client;
  stay?: Partial<Stay>;
  roomNumber?: string;
  onClose?: () => void;
}

export const ForeignTravelerCardReceipt: React.FC<ForeignTravelerCardReceiptProps> = ({
  client,
  stay,
  roomNumber,
  onClose,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const printEl = document.getElementById("printable-foreign-card");
    if (!printEl) return;

    const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>FICHE ETRANGER — بطاقة أجنبي</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 15mm 12mm;
    }
    html, body {
      margin: 0;
      padding: 0;
      font-family: Arial, sans-serif;
      background: #fff;
      color: #000;
      direction: rtl;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    table { border-collapse: collapse; width: 100%; }
    td { padding: 6px 8px; }
    * { box-sizing: border-box; }
  </style>
</head>
<body>
${printEl.innerHTML}
</body>
</html>`;

    const printWindow = window.open("", "_blank", "width=794,height=1123");
    if (!printWindow) {
      alert("يرجى السماح بالنوافذ المنبثقة لهذا الموقع لطباعة الوثيقة.");
      return;
    }

    // Fix relative image URLs so they resolve in the blank print window
    const origin = window.location.origin;
    const htmlWithAbsoluteUrls = html.replace(
      /src="(\/[^"]+)"/g,
      `src="${origin}$1"`
    );

    printWindow.document.open();
    printWindow.document.write(htmlWithAbsoluteUrls);
    printWindow.document.close();
    printWindow.onload = () => {
      printWindow.focus();
      printWindow.print();
      setTimeout(() => printWindow.close(), 1500);
    };
  };

  const formatDateString = (d?: string | Date) => {
    if (!d) return "—";
    return new Date(d).toLocaleDateString("ar-DZ", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  const todayDate = formatDateString(new Date());

  return (
    <div className="bg-slate-900/80 backdrop-blur-md fixed inset-0 z-50 overflow-y-auto p-4 flex items-center justify-center">
      {/* Container */}
      <div className="bg-white text-slate-900 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200 my-8">
        {/* Action Header - Hidden on Print */}
        <div className="no-print bg-slate-950 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🖨️</span>
            <div>
              <h3 className="font-bold text-lg text-white">FICHE ETRANGER — بطاقة أجنبي</h3>
              <p className="text-xs text-slate-400">معاينة وتنزيل/طباعة الوثيقة الرسمية للأجانب (1:1 A4)</p>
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
          id="printable-foreign-card"
          className="p-8 sm:p-10 text-black bg-white font-serif leading-relaxed text-right"
          dir="rtl"
        >
          {/* Header section matching official document layout */}
          <div className="border-b-2 border-black pb-4 mb-4">
            <div className="flex justify-between items-start">
              {/* Left Column: Date & Room Number */}
              <div className="text-right space-y-1 font-sans text-sm">
                <p className="font-bold">المسيلة في : <span className="font-mono">{todayDate}</span></p>
                <div className="inline-block border-2 border-black px-3 py-1 bg-gray-50 mt-1">
                  <span className="font-bold">رقم الغرفة : </span>
                  <span className="font-mono font-bold text-lg">{roomNumber || "—"}</span>
                </div>
              </div>

              {/* Center/Right Logo & Hotel Header */}
              <div className="flex items-center gap-4 text-right">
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
                <div>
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
            </div>

            {/* Title Banner */}
            <div className="mt-4 pt-2 border-t border-gray-400 text-center bg-gray-100 py-1.5 rounded">
              <h2 className="text-2xl font-extrabold text-black font-serif tracking-wide">
                FICHE ETRANGER / بطاقة أجنبي
              </h2>
            </div>
          </div>

          {/* Form Table matching exact 1:1 rows from بطاقة اجنبي.docx */}
          <table className="w-full border-collapse border border-black text-sm text-right">
            <tbody>
              {/* Row 1: Nom */}
              <tr className="border-b border-black">
                <td className="p-2 font-bold w-1/3 border-l border-black bg-gray-50">اللقب (Nom) :</td>
                <td className="p-2 font-semibold text-black uppercase">{client.lastName || "—"}</td>
              </tr>
              {/* Row 2: Prénom */}
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">الاسم (Prénom) :</td>
                <td className="p-2 font-semibold text-black uppercase">{client.firstName || "—"}</td>
              </tr>
              {/* Row 3: Né le */}
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">تاريخ الميلاد (Né le) :</td>
                <td className="p-2 font-mono dir-ltr" dir="ltr">{client.dateOfBirth ? formatDateString(client.dateOfBirth) : "—"}</td>
              </tr>
              {/* Row 4: Place of Birth */}
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">مكان الميلاد (A) :</td>
                <td className="p-2">{client.placeOfBirth || "—"}</td>
              </tr>
              {/* Row 5: Nationality */}
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">الجنسية (Nationalité) :</td>
                <td className="p-2 font-semibold">{client.nationality || "—"}</td>
              </tr>
              {/* Row 6: Profession */}
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">مهنة الأجنبي (Profession) :</td>
                <td className="p-2">{client.profession || "—"}</td>
              </tr>
              {/* Row 7: Foreign Domicile */}
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">عنوان إقامة الأجنبي بالخارج (Domicile) :</td>
                <td className="p-2">{client.foreignAddress || client.address || "—"}</td>
              </tr>
              {/* Row 8: Entry Date & Point */}
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">تاريخ ومكان الدخول إلى الجزائر (Date et point d&apos;entrée) :</td>
                <td className="p-2 font-mono dir-ltr" dir="ltr">
                  {client.entryDateToAlgeria ? formatDateString(client.entryDateToAlgeria) : (stay?.entryDateToAlgeria ? formatDateString(stay.entryDateToAlgeria) : "—")}
                  {client.entryPointToAlgeria ? ` — ${client.entryPointToAlgeria}` : ""}
                </td>
              </tr>

              {/* Passport Block */}
              <tr className="border-b border-black bg-gray-100">
                <td colSpan={2} className="p-1.5 font-bold text-center underline">
                  جواز السفر (Titre de voyage / Passeport)
                </td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">جواز السفر رقم (Passeport N°) :</td>
                <td className="p-2 font-mono font-bold dir-ltr" dir="ltr">{client.documentNumber || "—"}</td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">صادر بتاريخ (Délivré le) :</td>
                <td className="p-2 font-mono dir-ltr" dir="ltr">{formatDateString(client.passportIssueDate || client.documentIssueDate)}</td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">صالح إلى غاية تاريخ (Expiration le) :</td>
                <td className="p-2 font-mono dir-ltr" dir="ltr">{formatDateString(client.passportExpiryDate)}</td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">عن السلطات بـ (Autorisé par) :</td>
                <td className="p-2">{client.passportIssueAuthority || client.documentIssuePlace || "—"}</td>
              </tr>

              {/* Residence Card Block */}
              <tr className="border-b border-black bg-gray-100">
                <td colSpan={2} className="p-1.5 font-bold text-center underline">
                  بطاقة المقيم (Carte de séjour)
                </td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">رقم بطاقة المقيم (Carte séjour N°) :</td>
                <td className="p-2 font-mono dir-ltr" dir="ltr">{client.residenceCardNumber || "—"}</td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">صادرة بتاريخ (Délivrée le) :</td>
                <td className="p-2 font-mono dir-ltr" dir="ltr">{formatDateString(client.residenceCardIssueDate)}</td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">نهاية الصلاحية (Fin de vie) :</td>
                <td className="p-2 font-mono dir-ltr" dir="ltr">{formatDateString(client.residenceCardExpiryDate)}</td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">الجهة المصدرة (Chemin exportation) :</td>
                <td className="p-2">{client.residenceCardAuthority || "—"}</td>
              </tr>

              {/* Visa Block */}
              <tr className="border-b border-black bg-gray-100">
                <td colSpan={2} className="p-1.5 font-bold text-center underline">
                  التأشيرة (Visa)
                </td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">رقم التأشيرة (Visa N°) :</td>
                <td className="p-2 font-mono dir-ltr" dir="ltr">{client.visaNumber || stay?.visaNumber || "—"}</td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">تاريخ الصدور (Date de sortie) :</td>
                <td className="p-2 font-mono dir-ltr" dir="ltr">{formatDateString(client.visaIssueDate)}</td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">صلاحية التأشيرة (Visa Expiration) :</td>
                <td className="p-2 font-mono dir-ltr" dir="ltr">{formatDateString(client.visaExpiryDate)}</td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">عن القنصلية الجزائرية بـ (Consulat d&apos;Algérie à) :</td>
                <td className="p-2">{client.visaConsulate || "—"}</td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">صالحة لمدة (Valable jusqu&apos;au) :</td>
                <td className="p-2">{client.visaValidityPeriod || "—"}</td>
              </tr>

              {/* Visit Details */}
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">سبب الزيارة (Visite pour) :</td>
                <td className="p-2 font-semibold">{client.visitReason || "—"}</td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 font-bold border-l border-black bg-gray-50">مكان الزيارة (Lieu de visite) :</td>
                <td className="p-2">{client.visitPlace || "—"}</td>
              </tr>
            </tbody>
          </table>

          {/* Signature Box */}
          <div className="mt-6 pt-2">
            <div className="flex justify-between items-start text-sm font-bold">
              <div className="text-right">
                <p>المسيلة في : {todayDate}</p>
                <p className="mt-2 underline">توقيع المسافر الأجنبي</p>
                <div className="w-48 h-20 border border-dashed border-gray-400 mt-2 rounded bg-gray-50/30"></div>
              </div>

              <div className="text-center">
                <p className="opacity-0">المسيلة في :</p>
                <p className="mt-2 underline">التوقيع والختم للمرقد</p>
                <div className="w-48 h-20 border border-dashed border-gray-400 mt-2 rounded bg-gray-50/30"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Print handled via dedicated print window — no @media print needed here */}
    </div>
  );
};

export default ForeignTravelerCardReceipt;
