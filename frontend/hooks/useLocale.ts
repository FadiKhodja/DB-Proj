"use client";
import { useLocale, useTranslations, useFormatter } from "next-intl";

export function useT(namespace?: string) {
  const locale = useLocale();
  const t = useTranslations(namespace ? `common.${namespace}` : "common");
  const format = useFormatter();
  const isRtl = locale === "ar";

  const formatDate = (date: string | Date, options?: Intl.DateTimeFormatOptions) => {
    const d = typeof date === "string" ? new Date(date) : date;
    return d.toLocaleDateString(locale, { dateStyle: "short", ...options });
  };

  const formatDateLong = (date: string | Date) => {
    const d = typeof date === "string" ? new Date(date) : date;
    return d.toLocaleDateString(locale, { dateStyle: "long" });
  };

  const tEnum = {
    documentType: (key: string) => t(`documentTypes.${key}`),
    roomType: (key: string) => t(`roomTypes.${key}`),
    roomStatus: (key: string) => t(`roomStatuses.${key}`),
    stayStatus: (key: string) => t(`stayStatuses.${key}`),
    role: (key: string) => t(`roles.${key}`),
  };

  const pluralize = (count: number, singularKey: string, pluralKey: string) => {
    if (locale === "ar") {
      if (count === 0) return t(`mui.tablePagination.displayedRows`, { from: 0, to: 0, count: 0 });
      if (count === 1) return t(singularKey);
      if (count === 2) return `${count} ${t(pluralKey)}`; // dual
      if (count >= 3 && count <= 10) return `${count} ${t(pluralKey)}`; // few
      return `${count} ${t(pluralKey)}`; // many
    }
    return count === 1 ? t(singularKey) : `${count} ${t(pluralKey)}`;
  };

  return { t, locale, isRtl, formatDate, formatDateLong, tEnum, pluralize };
}