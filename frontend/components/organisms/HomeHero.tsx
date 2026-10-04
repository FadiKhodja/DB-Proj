"use client";
import { useT } from "@/hooks/useLocale";
import HotelIcon from "@mui/icons-material/Hotel";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import Link from "next/link";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { ReactNode } from "react";

interface HomeHeroProps {
  children?: ReactNode;
}

export default function HomeHero({ children }: HomeHeroProps) {
  const { t, isRtl } = useT();

  return (
    <Box
      component="section"
      aria-labelledby="hero-title"
      sx={{
        position: "relative",
        minHeight: { xs: "80vh", sm: "90vh" },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pt: { xs: 8, sm: 12 },
        pb: { xs: 8, sm: 12 },
        background: "linear-gradient(135deg, #fcf9f2 0%, #f6f3ec 50%, #ebe8e1 100%)",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%236f331a\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 36v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 6V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: 0.5,
        }}
      />

      <Box
        component="main"
        sx={{
          position: "relative",
          zIndex: 1,
          px: { xs: 3, sm: 4 },
          maxWidth: "lg",
          mx: "auto",
          width: "100%",
        }}
      >
        <Box textAlign="center" sx={{ maxWidth: 800, mx: "auto" }}>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: { xs: 80, sm: 96 },
              height: { xs: 80, sm: 96 },
              borderRadius: 3,
              mb: 5,
              background: "linear-gradient(135deg, #6f331a 0%, #8c4a2f 100%)",
              boxShadow: "0 16px 48px rgba(111,51,26,0.4)",
            }}
          >
            <HotelIcon sx={{ fontSize: { xs: 40, sm: 48 }, color: "#fff" }} />
          </Box>

          <Typography
            id="hero-title"
            variant="h1"
            fontWeight={700}
            color="text.primary"
            gutterBottom
            sx={{
              fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4rem" },
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            {t("appName")}
          </Typography>

          <Typography variant="h5" color="text.secondary" sx={{ mb: 4, fontWeight: 400, maxWidth: 600, mx: "auto" }}>
            {t("tagline")}
          </Typography>

          <Stack direction="row" spacing={3} justifyContent="center" flexWrap="wrap" sx={{ mb: 8 }}>
            <Button
              variant="contained"
              size="large"
              component={Link}
              href="/register"
              startIcon={<HotelIcon />}
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2,
                fontSize: "1rem",
                fontWeight: 600,
                boxShadow: "0 8px 24px rgba(111,51,26,0.35)",
              }}
            >
              {t("registration")}
            </Button>
            <Button
              variant="outlined"
              size="large"
              component={Link}
              href="/admin/dashboard"
              endIcon={<AdminPanelSettingsIcon />}
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2,
                fontSize: "1rem",
                fontWeight: 600,
                borderWidth: "2px",
                borderColor: "#6f331a",
                color: "#6f331a",
                "&:hover": {
                  backgroundColor: "#fff5f0",
                  borderColor: "#8c4a2f",
                },
              }}
            >
              {t("dashboard")}
            </Button>
          </Stack>

          {children && (
            <Box sx={{ mt: 6 }}>
              {children}
            </Box>
          )}
        </Box>

        <Box
          sx={{
            mt: { xs: 10, sm: 12 },
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: { xs: 2, sm: 4 },
            flexWrap: "wrap",
          }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              padding: "12px 24px",
              backgroundColor: "rgba(255,255,255,0.8)",
              backdropFilter: "blur(8px)",
              borderRadius: 2,
              border: "1px solid #ebe8e1",
              boxShadow: "0 4px 16px rgba(28,28,24,0.06)",
            }}
          >
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 36,
                height: 36,
                borderRadius: "50%",
                backgroundColor: "#fff5f0",
                color: "#6f331a",
              }}
            >
              <HotelIcon fontSize="small" />
            </Box>
            <Box>
              <Typography variant="body2" fontWeight={600} color="text.primary" sx={{ lineHeight: 1.2 }}>
                حي العرقوب، شارع العقيد الحواس
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.2 }}>
                المسيلة، الجزائر
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              padding: "12px 24px",
              backgroundColor: "rgba(255,255,255,0.8)",
              backdropFilter: "blur(8px)",
              borderRadius: 2,
              border: "1px solid #ebe8e1",
              boxShadow: "0 4px 16px rgba(28,28,24,0.06)",
            }}
          >
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 36,
                height: 36,
                borderRadius: "50%",
                backgroundColor: "#f0f5ec",
                color: "#52634a",
              }}
            >
              <AdminPanelSettingsIcon fontSize="small" />
            </Box>
            <Box>
              <Typography variant="body2" fontWeight={600} color="text.primary" sx={{ lineHeight: 1.2 }}>
                035 36 27 61 / 06 63 27 48 16
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.2 }}>
                {t("footer.hours")}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}