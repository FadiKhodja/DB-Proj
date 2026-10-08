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