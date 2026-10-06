"use client";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Link from "next/link";
import Image from "next/image";
import LanguageSwitcher from "./LanguageSwitcher";
import { useT } from "@/hooks/useLocale";

export default function PublicHeader() {
  const { t } = useT();
  return (
    <AppBar position="sticky" sx={{ zIndex: 1200, backgroundColor: "rgba(255,255,255,0.9)", borderBottom: "1px solid #ebe8e1", backdropFilter: "blur(8px)" }}>
      <Toolbar sx={{ gap: 2, py: 1 }}>
        <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
          <Box display="flex" alignItems="center" gap={1.5} sx={{ me: 2 }}>
            <Box
              sx={{
                position: "relative",
                width: 42,
                height: 48,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Image src="/logo.png" alt={t("appName")} width={42} height={48} style={{ objectFit: "contain" }} />
            </Box>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              {t("appName")}
            </Typography>
          </Box>
        </Link>

        <Box display="flex" gap={0.5} sx={{ flexGrow: 1, ms: 2 }}>
          <Button
            component={Link}
            href="/register"
            variant="text"
            sx={{
              textTransform: "none",
              fontWeight: 500,
              fontSize: "0.875rem",
              borderRadius: 2,
              py: 0.5,
              px: 1.5,
              color: "text.secondary",
              "&:hover": {
                backgroundColor: "#fcf9f2",
                color: "#6f331a",
              },
            }}
          >
            {t("registration")}
          </Button>
        </Box>

        <LanguageSwitcher />
      </Toolbar>
    </AppBar>
  );
}