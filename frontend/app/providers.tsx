"use client";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "../lib/theme";
import { useEffect } from "react";

export default function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Preload fonts for better performance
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

    return () => {
      document.head.removeChild(link1);
      document.head.removeChild(link2);
    };
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}