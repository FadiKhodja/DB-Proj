"use client";
import { createTheme, ThemeOptions } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    tertiary: Palette["primary"];
    surface: {
      lowest: string;
      low: string;
      main: string;
      high: string;
      highest: string;
      dim: string;
      variant: string;
    };
  }
  interface PaletteOptions {
    tertiary?: PaletteOptions["primary"];
    surface?: {
      lowest?: string;
      low?: string;
      main?: string;
      high?: string;
      highest?: string;
      dim?: string;
      variant?: string;
    };
  }
  interface TypographyVariants {
    fontFamilyHeading: string;
  }
  interface TypographyVariantsOptions {
    fontFamilyHeading?: string;
  }
}

const baseTheme = createTheme({
  palette: {
    primary: {
      main: "#6f331a",
      light: "#8c4a2f",
      dark: "#4a200f",
      contrastText: "#fff",
    },
    secondary: {
      main: "#52634a",
      light: "#b9ccad",
      dark: "#3a4a33",
      contrastText: "#fff",
    },
    tertiary: {
      main: "#663a00",
      light: "#874f00",
      dark: "#442600",
      contrastText: "#fff",
    },
    error: {
      main: "#ba1a1a",
      light: "#ffdad6",
      dark: "#93000a",
      contrastText: "#fff",
    },
    background: {
      default: "#fcf9f2",
      paper: "#ffffff",
    },
    surface: {
      lowest: "#ffffff",
      low: "#f6f3ec",
      main: "#f1eee7",
      high: "#ebe8e1",
      highest: "#e5e2db",
      dim: "#dcdad3",
      variant: "#e5e2db",
    },
    text: {
      primary: "#1c1c18",
      secondary: "#53433d",
    },
    divider: "#e5e2db",
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: 'Inter, "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontFamilyHeading: 'Plus Jakarta Sans, "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h1: {
      fontFamily: 'Plus Jakarta Sans, "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontSize: "2rem",
      fontWeight: 700,
      lineHeight: 1.25,
      letterSpacing: "-0.02em",
    },
    h2: {
      fontFamily: 'Plus Jakarta Sans, "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontSize: "1.5rem",
      fontWeight: 600,
      lineHeight: 1.33,
      letterSpacing: "-0.01em",
    },
    h3: {
      fontFamily: 'Plus Jakarta Sans, "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontSize: "1.25rem",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h4: {
      fontFamily: 'Plus Jakarta Sans, "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontSize: "1.125rem",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h5: {
      fontFamily: 'Plus Jakarta Sans, "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontSize: "1rem",
      fontWeight: 600,
      lineHeight: 1.5,
    },
    h6: {
      fontFamily: 'Plus Jakarta Sans, "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontSize: "0.875rem",
      fontWeight: 600,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.5,
      fontWeight: 400,
    },
    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.43,
      fontWeight: 400,
    },
    button: {
      fontFamily: 'Plus Jakarta Sans, "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontSize: "0.875rem",
      fontWeight: 600,
      lineHeight: 1.5,
      textTransform: "none",
    },
    caption: {
      fontSize: "0.75rem",
      lineHeight: 1.5,
      fontWeight: 400,
    },
    overline: {
      fontSize: "0.625rem",
      lineHeight: 1.6,
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
    },
  },
  shadows: [
    "none",
    "0 1px 2px rgba(28,28,24,0.04), 0 1px 3px rgba(28,28,24,0.06)",
    "0 2px 4px rgba(28,28,24,0.05), 0 2px 6px rgba(28,28,24,0.07)",
    "0 4px 8px rgba(28,28,24,0.06), 0 4px 12px rgba(28,28,24,0.08)",
    "0 6px 12px rgba(28,28,24,0.07), 0 6px 16px rgba(28,28,24,0.09)",
    "0 8px 16px rgba(28,28,24,0.08), 0 8px 20px rgba(28,28,24,0.1)",
    "0 10px 20px rgba(28,28,24,0.09), 0 10px 24px rgba(28,28,24,0.11)",
    "0 12px 24px rgba(28,28,24,0.1), 0 12px 28px rgba(28,28,24,0.12)",
    "0 14px 28px rgba(28,28,24,0.11), 0 14px 32px rgba(28,28,24,0.13)",
    "0 16px 32px rgba(28,28,24,0.12), 0 16px 36px rgba(28,28,24,0.14)",
    "0 18px 36px rgba(28,28,24,0.13), 0 18px 40px rgba(28,28,24,0.15)",
    "0 20px 40px rgba(28,28,24,0.14), 0 20px 44px rgba(28,28,24,0.16)",
    "0 22px 44px rgba(28,28,24,0.15), 0 22px 48px rgba(28,28,24,0.17)",
    "0 24px 48px rgba(28,28,24,0.16), 0 24px 52px rgba(28,28,24,0.18)",
    "0 26px 52px rgba(28,28,24,0.17), 0 26px 56px rgba(28,28,24,0.19)",
    "0 28px 56px rgba(28,28,24,0.18), 0 28px 60px rgba(28,28,24,0.2)",
    "0 30px 60px rgba(28,28,24,0.19), 0 30px 64px rgba(28,28,24,0.21)",
    "0 32px 64px rgba(28,28,24,0.2), 0 32px 68px rgba(28,28,24,0.22)",
    "0 34px 68px rgba(28,28,24,0.21), 0 34px 72px rgba(28,28,24,0.23)",
    "0 36px 72px rgba(28,28,24,0.22), 0 36px 76px rgba(28,28,24,0.24)",
    "0 38px 76px rgba(28,28,24,0.23), 0 38px 80px rgba(28,28,24,0.25)",
    "0 40px 80px rgba(28,28,24,0.24), 0 40px 84px rgba(28,28,24,0.26)",
    "0 42px 84px rgba(28,28,24,0.25), 0 42px 88px rgba(28,28,24,0.27)",
    "0 44px 88px rgba(28,28,24,0.26), 0 44px 92px rgba(28,28,24,0.28)",
    "0 46px 92px rgba(28,28,24,0.27), 0 46px 96px rgba(28,28,24,0.29)",
  ],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "@font-face": [
          {
            fontFamily: "Inter",
            fontStyle: "normal",
            fontWeight: "100 900",
            fontDisplay: "swap",
            src: 'url("https://fonts.gstatic.com/s/inter/v19/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff2") format("woff2")',
          },
          {
            fontFamily: "Plus Jakarta Sans",
            fontStyle: "normal",
            fontWeight: "200 800",
            fontDisplay: "swap",
            src: 'url("https://fonts.gstatic.com/s/plusjakartasans/v12/XLYgIZ1JhQKeWk6oErDRDPU79P8FOhiGGZbHPA.woff2") format("woff2")',
          },
          {
            fontFamily: "Cairo",
            fontStyle: "normal",
            fontWeight: "200 900",
            fontDisplay: "swap",
            src: 'url("https://fonts.gstatic.com/s/cairo/v22/SLXRc1nY6HkvalI61gXfFQ.woff2") format("woff2")',
          },
        ],
        html: {
          backgroundColor: "#fcf9f2",
          color: "#1c1c18",
        },
        body: {
          backgroundColor: "#fcf9f2",
          color: "#1c1c18",
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
        variant: "contained",
      },
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: "10px 20px",
          fontSize: "0.875rem",
          fontWeight: 600,
          textTransform: "none",
          transition: "all 0.15s ease",
          "&:hover": {
            transform: "translateY(-1px)",
            boxShadow: "0 4px 12px rgba(111,51,26,0.35)",
          },
          "&:active": {
            transform: "translateY(0)",
          },
        },
        containedPrimary: {
          backgroundColor: "#6f331a",
          "&:hover": {
            backgroundColor: "#8c4a2f",
            boxShadow: "0 4px 12px rgba(111,51,26,0.35)",
          },
        },
        containedSecondary: {
          backgroundColor: "#52634a",
          "&:hover": {
            backgroundColor: "#6b7d60",
            boxShadow: "0 4px 12px rgba(82,99,74,0.35)",
          },
        },
        outlined: {
          borderWidth: "1.5px",
          borderColor: "#dcdad3",
          backgroundColor: "#ffffff",
          "&:hover": {
            borderColor: "#6f331a",
            backgroundColor: "#fffcf8",
            boxShadow: "none",
          },
        },
        text: {
          color: "#6f331a",
          "&:hover": {
            backgroundColor: "#fff5f0",
          },
        },
        sizeSmall: {
          padding: "6px 14px",
          fontSize: "0.75rem",
          borderRadius: 8,
        },
        sizeLarge: {
          padding: "14px 28px",
          fontSize: "1rem",
          borderRadius: 12,
        },
      },
    },
    MuiCard: {
      defaultProps: {
        elevation: 1,
        variant: "elevation",
      },
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          borderRadius: 14,
          border: "1px solid #ebe8e1",
          boxShadow: "0 2px 8px rgba(28,28,24,0.05)",
          transition: "box-shadow 0.2s ease, transform 0.15s ease",
          "&:hover": {
            boxShadow: "0 8px 24px rgba(28,28,24,0.08)",
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
        elevation1: {
          boxShadow: "0 1px 3px rgba(28,28,24,0.05), 0 1px 2px rgba(28,28,24,0.04)",
        },
        elevation2: {
          boxShadow: "0 2px 6px rgba(28,28,24,0.06), 0 2px 4px rgba(28,28,24,0.05)",
        },
        elevation3: {
          boxShadow: "0 4px 12px rgba(28,28,24,0.07), 0 4px 8px rgba(28,28,24,0.06)",
        },
      },
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
        color: "default",
      },
      styleOverrides: {
        root: {
          backgroundColor: "rgba(255,255,255,0.9)",
          borderBottom: "1px solid #ebe8e1",
          backdropFilter: "blur(8px)",
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        size: "small",
      },
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 10,
            backgroundColor: "#ffffff",
            transition: "all 0.15s ease",
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#dcdad3",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#6f331a",
              borderWidth: 2,
              boxShadow: "0 0 0 3px rgba(111,51,26,0.12)",
            },
            "&.Mui-error .MuiOutlinedInput-notchedOutline": {
              borderColor: "#ba1a1a",
            },
          },
          "& .MuiInputLabel-root": {
            fontSize: "0.8125rem",
            fontWeight: 500,
            color: "#53433d",
            "&.Mui-focused": {
              color: "#6f331a",
            },
            "&.Mui-error": {
              color: "#ba1a1a",
            },
          },
          "& .MuiFormHelperText-root": {
            fontSize: "0.7rem",
            marginTop: 4,
          },
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          fontSize: "0.875rem",
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: "0.875rem",
          padding: "10px 16px",
          "&:hover": {
            backgroundColor: "#fcf9f2",
          },
        },
      },
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: "1px solid #ebe8e1",
          backgroundColor: "#ffffff",
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: "#fcf9f2",
          "& .MuiTableCell-head": {
            fontFamily: 'Plus Jakarta Sans, "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            fontWeight: 600,
            fontSize: "0.75rem",
            color: "#53433d",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            borderBottom: "1px solid #ebe8e1",
            padding: "12px 16px",
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: "1px solid #f1eee7",
          padding: "12px 16px",
          fontSize: "0.875rem",
        },
        head: {
          fontWeight: 600,
        },
        body: {
          color: "#1c1c18",
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          "&:last-child .MuiTableCell-root": {
            borderBottom: "none",
          },
          "&:hover": {
            backgroundColor: "#fcf9f2",
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 9999,
          fontWeight: 500,
          fontSize: "0.7rem",
          height: 24,
        },
        sizeSmall: {
          height: 20,
          fontSize: "0.65rem",
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          fontSize: "0.875rem",
          padding: "12px 16px",
        },
        standardSuccess: {
          backgroundColor: "#d5e9c8",
          color: "#3a4a33",
        },
        standardError: {
          backgroundColor: "#ffdad6",
          color: "#93000a",
        },
        standardWarning: {
          backgroundColor: "#ffdcbd",
          color: "#442600",
        },
        standardInfo: {
          backgroundColor: "#ffe0e0",
          color: "#6f331a",
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 16,
          boxShadow: "0 12px 40px rgba(28,28,24,0.15)",
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontFamily: 'Plus Jakarta Sans, "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          fontSize: "1.125rem",
          fontWeight: 600,
          padding: "20px 24px 8px",
        },
      },
    },
    MuiDialogContent: {
      styleOverrides: {
        root: {
          padding: "0 24px 24px",
        },
      },
    },
    MuiDialogActions: {
      styleOverrides: {
        root: {
          padding: "8px 24px 20px",
          gap: 8,
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          height: 3,
          borderRadius: "3px 3px 0 0",
          backgroundColor: "#6f331a",
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          fontFamily: 'Plus Jakarta Sans, "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          fontWeight: 500,
          fontSize: "0.875rem",
          textTransform: "none",
          minHeight: 48,
          "&.Mui-selected": {
            color: "#6f331a",
          },
        },
      },
    },
    MuiAvatar: {
      styleOverrides: {
        root: {
          backgroundColor: "#f6f3ec",
          color: "#6f331a",
          fontWeight: 600,
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: "#1c1c18",
          borderRadius: 8,
          fontSize: "0.75rem",
          padding: "8px 12px",
        },
      },
    },
    MuiPaginationItem: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
          color: "#53433d",
          "&.Mui-selected": {
            backgroundColor: "#6f331a",
            color: "#fff",
            "&:hover": {
              backgroundColor: "#8c4a2f",
            },
          },
          "&:hover": {
            backgroundColor: "#f6f3ec",
          },
        },
      },
    },
    MuiAutocomplete: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 10,
          },
        },
        popper: {
          "& .MuiPaper-root": {
            borderRadius: 12,
            boxShadow: "0 8px 24px rgba(28,28,24,0.12)",
          },
        },
      },
    },
  },
});

export function createDirectionalTheme(direction: "ltr" | "rtl") {
  const isRtl = direction === "rtl";
  const cairoFont = '"Cairo", "Plus Jakarta Sans", Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  return createTheme(baseTheme, {
    direction,
    typography: isRtl
      ? {
          fontFamily: cairoFont,
          fontFamilyHeading: cairoFont,
          h1: { fontFamily: cairoFont },
          h2: { fontFamily: cairoFont },
          h3: { fontFamily: cairoFont },
          h4: { fontFamily: cairoFont },
          h5: { fontFamily: cairoFont },
          h6: { fontFamily: cairoFont },
          button: { fontFamily: cairoFont },
        }
      : {},
  });
}

export default baseTheme;