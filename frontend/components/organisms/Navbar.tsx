"use client";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { clearToken } from "../../lib/auth";
import { apiFetch } from "../../lib/api";

export default function Navbar() {
  const router = useRouter();
  async function logout() {
    try { await apiFetch("/auth/logout", { method: "POST" }); } catch { /* ignore */ }
    clearToken();
    router.push("/login");
  }
  return (
    <AppBar position="static" color="primary">
      <Toolbar sx={{ gap: 1 }}>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
          <Link href="/admin/dashboard" style={{ color: "inherit", textDecoration: "none" }}>
            M&apos;Sila Motel
          </Link>
        </Typography>
        <Button color="inherit" component={Link} href="/admin/dashboard">Dashboard</Button>
        <Button color="inherit" component={Link} href="/admin/clients">Clients</Button>
        <Button color="inherit" component={Link} href="/admin/rooms">Rooms</Button>
        <Button color="inherit" component={Link} href="/admin/stays">Stays</Button>
        <Box sx={{ width: 12 }} />
        <Button color="inherit" variant="outlined" onClick={logout} sx={{ borderColor: "rgba(255,255,255,0.5)" }}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}
