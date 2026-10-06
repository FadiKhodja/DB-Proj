"use client";
import { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { clearToken } from "@/lib/auth";
import { apiFetch } from "@/lib/api";
import HotelIcon from "@mui/icons-material/Hotel";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import MeetingRoomIcon from "@mui/icons-material/MeetingRoom";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import LanguageSwitcher from "@/components/organisms/LanguageSwitcher";
import { useT } from "@/hooks/useLocale";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { t, isRtl } = useT();
  const [mobileOpen, setMobileOpen] = useState(false);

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
    { href: "/admin/dashboard", label: t("dashboard"), icon: DashboardIcon },
    { href: "/admin/clients", label: t("clients"), icon: PeopleIcon },
    { href: "/admin/rooms", label: t("rooms"), icon: MeetingRoomIcon },
    { href: "/admin/stays", label: t("stays"), icon: HotelIcon },
  ] as const;

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  return (
    <AppBar position="sticky" sx={{ zIndex: 1200 }}>
      <Toolbar sx={{ gap: { xs: 1, sm: 2 }, py: 1 }}>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{ display: { md: "none" }, color: "text.primary", me: 1 }}
        >
          <MenuIcon />
        </IconButton>

        <Link href="/admin/dashboard" style={{ textDecoration: "none", color: "inherit" }}>
          <Box display="flex" alignItems="center" gap={1.5} sx={{ me: 2 }}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 36,
                height: 36,
                borderRadius: 2,
                background: "linear-gradient(135deg, #6f331a 0%, #8c4a2f 100%)",
              }}
            >
              <HotelIcon sx={{ fontSize: 20, color: "#fff" }} />
            </Box>
            <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ fontSize: { xs: "1.1rem", sm: "1.25rem" } }}>
              {t("appName")}
            </Typography>
          </Box>
        </Link>

        <Box display={{ xs: "none", md: "flex" }} gap={0.5} sx={{ flexGrow: 1, ms: 2 }}>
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

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, ms: "auto" }}>
          <LanguageSwitcher />
          <Button
            variant="outlined"
            onClick={logout}
            startIcon={<LogoutIcon />}
            sx={{
              display: { xs: "none", sm: "inline-flex" },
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

      <Drawer
        anchor={isRtl ? "right" : "left"}
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: 280, p: 2 },
        }}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Box display="flex" alignItems="center" gap={1.5}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 36,
                height: 36,
                borderRadius: 2,
                background: "linear-gradient(135deg, #6f331a 0%, #8c4a2f 100%)",
              }}
            >
              <HotelIcon sx={{ fontSize: 20, color: "#fff" }} />
            </Box>
            <Typography variant="h6" fontWeight={700}>
              {t("appName")}
            </Typography>
          </Box>
          <IconButton onClick={handleDrawerToggle}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider sx={{ mb: 2 }} />
        <List>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== "/admin/dashboard" && pathname.startsWith(item.href));
            return (
              <ListItem key={item.href} disablePadding sx={{ mb: 1 }}>
                <ListItemButton
                  component={Link}
                  href={item.href}
                  onClick={handleDrawerToggle}
                  selected={isActive}
                  sx={{
                    borderRadius: 2,
                    backgroundColor: isActive ? "#fff5f0 !important" : "transparent",
                    color: isActive ? "#6f331a" : "text.primary",
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40, color: isActive ? "#6f331a" : "inherit" }}>
                    <Icon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: isActive ? 700 : 500 }} />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
        <Divider sx={{ my: 2 }} />
        <Button
          variant="outlined"
          color="error"
          onClick={() => {
            handleDrawerToggle();
            logout();
          }}
          startIcon={<LogoutIcon />}
          fullWidth
        >
          {t("logout")}
        </Button>
      </Drawer>
    </AppBar>
  );
}