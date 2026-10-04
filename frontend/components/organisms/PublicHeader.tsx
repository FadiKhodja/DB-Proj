"use client";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Link from "next/link";
import HotelIcon from "@mui/icons-material/Hotel";
import LanguageSwitcher from "./LanguageSwitcher";

export default function PublicHeader() {
  return (
    <AppBar position="sticky" sx={{ zIndex: 1200, backgroundColor: "rgba(255,255,255,0.9)", borderBottom: "1px solid #ebe8e1", backdropFilter: "blur(8px)" }}>
      <Toolbar sx={{ gap: 2, py: 1 }}>
        <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
          <Box display="flex" alignItems="center" gap={1.5} sx={{ mr: 2 }}>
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
              مرقد بني حماد
            </Typography>
          </Box>
        </Link>

        <Box display="flex" gap={0.5} sx={{ flexGrow: 1, ml: 2 }}>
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
            تسجيل نزيل
          </Button>
          <Button
            component={Link}
            href="/admin/dashboard"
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
            لوحة التحكم
          </Button>
        </Box>

        <LanguageSwitcher />
      </Toolbar>
    </AppBar>
  );
}