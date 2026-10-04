import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "common" });
  return {
    title: t("appNameEn"),
    description: t("tagline"),
    openGraph: {
      title: t("appNameEn"),
      description: t("tagline"),
      locale: locale === "ar" ? "ar_DZ" : "fr_FR",
      siteName: t("appNameEn"),
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const messages = await getMessages();
  const isRtl = locale === "ar";
  const dir = isRtl ? "rtl" : "ltr";
  const lang = locale === "ar" ? "ar" : "fr";

  return (
    <html lang={lang} dir={dir}>
      <body className={isRtl ? "rtl" : "ltr"}>
        <NextIntlClientProvider messages={messages}>
          <Providers locale={locale as "ar" | "fr"}>{children}</Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
