"use client";
import { ThemeProvider, CssBaseline, StyledEngineProvider, createTheme } from "@mui/material";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";
import rtlPlugin from "stylis-plugin-rtl";
import { useMemo, useEffect } from "react";
import baseTheme, { createDirectionalTheme } from "@/lib/theme";

const rtlCache = createCache({
  key: "muirtl",
  stylisPlugins: [prefixer, rtlPlugin],
});

const ltrCache = createCache({
  key: "muiltr",
  stylisPlugins: [prefixer],
});

export default function Providers({ children, locale }: { children: React.ReactNode; locale: "ar" | "fr" }) {
  const isRtl = locale === "ar";

  const emotionCache = useMemo(() => (isRtl ? rtlCache : ltrCache), [isRtl]);

  const directionTheme = useMemo(() => createDirectionalTheme(isRtl ? "rtl" : "ltr"), [isRtl]);

  useEffect(() => {
    const link1 = document.createElement("link");
    link1.rel = "preload";
    link1.as = "font";
    link1.type = "font/woff2";
    link1.href = "https://fonts.gstatic.com/s/inter/v19/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff2";
    link1.crossOrigin = "anonymous";
    document.head.appendChild(link1);

    const link2 = document.createElement("link");
    link2.rel = "preload";
    link2.as = "font";
    link2.type = "font/woff2";
    link2.href = "https://fonts.gstatic.com/s/plusjakartasans/v12/XLYgIZ1JhQKeWk6oErDRDPU79P8FOhiGGZbHPA.woff2";
    link2.crossOrigin = "anonymous";
    document.head.appendChild(link2);

    const link3 = document.createElement("link");
    link3.rel = "preload";
    link3.as = "font";
    link3.type = "font/woff2";
    link3.href = "https://fonts.gstatic.com/s/cairo/v22/SLXRc1nY6HkvalI61gXfFQ.woff2";
    link3.crossOrigin = "anonymous";
    document.head.appendChild(link3);

    return () => {
      document.head.removeChild(link1);
      document.head.removeChild(link2);
      document.head.removeChild(link3);
    };
  }, []);

  return (
    <CacheProvider value={emotionCache}>
      <StyledEngineProvider injectFirst>
        <ThemeProvider theme={directionTheme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </StyledEngineProvider>
    </CacheProvider>
  );
}