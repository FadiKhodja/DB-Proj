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
    icons: {
      icon: "/logo.png",
      shortcut: "/logo.png",
      apple: "/logo.png",
    },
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={isRtl ? "rtl" : "ltr"}>
        <NextIntlClientProvider messages={messages}>
          <Providers locale={locale as "ar" | "fr"}>{children}</Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
