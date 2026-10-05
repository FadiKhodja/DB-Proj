"use client";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { clearToken } from "@/lib/auth";
import { apiFetch } from "@/lib/api";
import HotelIcon from "@mui/icons-material/Hotel";
import LanguageSwitcher from "@/components/organisms/LanguageSwitcher";
import { useT } from "@/hooks/useLocale";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useT();
  async function logout() {
    try {
      await apiFetch("/auth/logout", { method: "POST" });
    } catch {
      /* ignore */
    }
    clearToken();
    router.push("/admin/login");
  }

  const navItems = [
    { href: "/admin/dashboard", label: t("dashboard"), icon: HotelIcon },
    { href: "/admin/clients", label: t("clients") },
    { href: "/admin/rooms", label: t("rooms") },
    { href: "/admin/stays", label: t("stays") },
  ] as const;

  return (
    <AppBar position="sticky" sx={{ zIndex: 1200 }}>
      <Toolbar sx={{ gap: 2, py: 1 }}>
        <Link href="/admin/dashboard" style={{ textDecoration: "none", color: "inherit" }}>
          <Box display="flex" alignItems="center" gap={1.5} sx={{ me: 2 }}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 40,
                borderRadius: 2,
                background: "linear-gradient(135deg, #6f331a 0%, #8c4a2f 100%)",
              }}
            >
              <HotelIcon sx={{ fontSize: 22, color: "#fff" }} />
            </Box>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              {t("appName")}
            </Typography>
          </Box>
        </Link>

        <Box display="flex" gap={0.5} sx={{ flexGrow: 1, ms: 2 }}>
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/admin/dashboard" && pathname.startsWith(item.href));
            return (
              <Button
                key={item.href}
                component={Link}
                href={item.href}
                variant="text"
                sx={{
                  textTransform: "none",
                  fontWeight: isActive ? 700 : 500,
                  fontSize: "0.875rem",
                  borderRadius: 2,
                  py: 0.5,
                  px: 1.5,
                  backgroundColor: isActive ? "#fff5f0" : "transparent",
                  color: isActive ? "#6f331a" : "text.secondary",
                  "&:hover": {
                    backgroundColor: "#fcf9f2",
                    color: "#6f331a",
                  },
                }}
              >
                {item.label}
              </Button>
            );
          })}
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <LanguageSwitcher />
          <Button
            variant="outlined"
            onClick={logout}
            startIcon={<HotelIcon />}
            sx={{
              borderColor: "#dcdad3",
              color: "text.secondary",
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 500,
              "&:hover": {
                borderColor: "#ba1a1a",
                color: "#ba1a1a",
                backgroundColor: "#fff0f0",
              },
            }}
          >
            {t("logout")}
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}