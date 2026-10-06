"use client";
import { useT } from "@/hooks/useLocale";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Link from "next/link";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import HotelIcon from "@mui/icons-material/Hotel";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EmailIcon from "@mui/icons-material/Email";
import FacebookIcon from "@mui/icons-material/Facebook";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import MapIcon from "@mui/icons-material/Map";
import LanguageSwitcher from "@/components/organisms/LanguageSwitcher";

export default function HomeFooter() {
  const { t } = useT();
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    navigation: [
      { href: "/register", label: t("footer.guestRegistration") },
      { href: "/admin/dashboard", label: t("footer.adminDashboard") },
      { href: "/login", label: t("footer.staffLogin") },
    ],
    services: [
      { href: "/register", label: t("footer.bookRoom") },
      { href: "/register", label: t("footer.extendedStay") },
      { href: "/register", label: t("footer.groupBooking") },
      { href: "/register", label: t("footer.specialRequests") },
    ],
    legal: [
      { href: "#", label: t("footer.privacyPolicy") },
      { href: "#", label: t("footer.termsOfService") },
      { href: "#", label: t("footer.cookiePolicy") },
    ],
  };

  const linkSx = {
    color: "#ebe8e1",
    textDecoration: "none",
    "&:hover": { color: "#ffb599" },
    display: "block",
    lineHeight: 1.6,
  };

  return (
    <Box
      component="footer"
      role="contentinfo"
      sx={{
        backgroundColor: "#1c1c18",
        color: "#fcf9f2",
        pt: { xs: 6, sm: 8 },
        pb: 4,
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 3, sm: 4 } }}>
        <Grid container spacing={5}>
          <Grid item xs={12} sm={6} lg={4}>
            <Box sx={{ mb: 4 }}>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 56,
                  height: 56,
                  borderRadius: 2,
                  mb: 3,
                  background: "linear-gradient(135deg, #6f331a 0%, #8c4a2f 100%)",
                }}
              >
                <HotelIcon sx={{ fontSize: 28, color: "#fff" }} />
              </Box>
              <Typography variant="h5" fontWeight={700} gutterBottom color="inherit">
                {t("appName")}
              </Typography>
              <Typography variant="body2" color="#ebe8e1" gutterBottom>
                {t("appNameEn")}
              </Typography>
              <Typography variant="body2" color="#a0a0a0" paragraph sx={{ fontStyle: "italic" }}>
                {t("footer.tagline")}
              </Typography>
            </Box>

            <Stack spacing={1.5} sx={{ mt: 3, pt: 3, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
              <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, color: "#ebe8e1" }}>
                <LocationOnIcon sx={{ fontSize: 20, mt: 0.5, color: "#ffb599", flexShrink: 0 }} />
                <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                  {t("footer.address")}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, color: "#ebe8e1" }}>
                <PhoneIcon sx={{ fontSize: 20, color: "#ffb599", flexShrink: 0 }} />
                <Box>
                  {t("footer.phones").split(" / ").map((phone, i) => (
                    <Typography key={i} variant="body2" sx={{ lineHeight: 1.6 }}>
                      <Link href={`tel:${phone.replace(/\s/g, "")}`} style={linkSx as React.CSSProperties}>
                        {phone}
                      </Link>
                    </Typography>
                  ))}
                </Box>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, color: "#ebe8e1" }}>
                <EmailIcon sx={{ fontSize: 20, color: "#ffb599", flexShrink: 0 }} />
                <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                  <Link href={`mailto:${t("footer.email")}`} style={linkSx as React.CSSProperties}>
                    {t("footer.email")}
                  </Link>
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, color: "#ebe8e1" }}>
                <AccessTimeIcon sx={{ fontSize: 20, color: "#ffb599", flexShrink: 0 }} />
                <Box>
                  <Typography variant="body2" sx={{ lineHeight: 1.6 }}>{t("footer.hours")}</Typography>
                  <Typography variant="body2" sx={{ lineHeight: 1.6, color: "#a0a0a0" }}>
                    {t("footer.checkInTime")} · {t("footer.checkOutTime")}
                  </Typography>
                </Box>
              </Box>
            </Stack>
          </Grid>

          <Grid item xs={12} sm={6} lg={2}>
            <Typography variant="h6" fontWeight={700} color="inherit" gutterBottom>
              {t("footer.quickLinks")}
            </Typography>
            <Stack spacing={1.5}>
              {footerLinks.navigation.map((link) => (
                <Link key={link.href} href={link.href} style={linkSx as React.CSSProperties}>
                  {link.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12} sm={6} lg={2}>
            <Typography variant="h6" fontWeight={700} color="inherit" gutterBottom>
              {t("footer.services")}
            </Typography>
            <Stack spacing={1.5}>
              {footerLinks.services.map((link) => (
                <Link key={link.href} href={link.href} style={linkSx as React.CSSProperties}>
                  {link.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12} sm={6} lg={2}>
            <Typography variant="h6" fontWeight={700} color="inherit" gutterBottom>
              {t("footer.legal")}
            </Typography>
            <Stack spacing={1.5}>
              {footerLinks.legal.map((link) => (
                <Link key={link.href} href={link.href} style={linkSx as React.CSSProperties}>
                  {link.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12} sm={6} lg={2}>
            <Typography variant="h6" fontWeight={700} color="inherit" gutterBottom>
              {t("footer.connect")}
            </Typography>
            <Stack spacing={1.5}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, color: "#ebe8e1" }}>
                <FacebookIcon sx={{ fontSize: 24, color: "#1877f2" }} />
                <Typography variant="body2">
                  <Link
                    href={t("footer.facebookUrl")}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={linkSx as React.CSSProperties}
                  >
                    {t("footer.facebook")}
                  </Link>
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, color: "#ebe8e1" }}>
                <WhatsAppIcon sx={{ fontSize: 24, color: "#25d366" }} />
                <Typography variant="body2">
                  <Link
                    href={t("footer.whatsappUrl")}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={linkSx as React.CSSProperties}
                  >
                    {t("footer.whatsapp")} ({t("footer.whatsappPhone")})
                  </Link>
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, color: "#ebe8e1" }}>
                <MapIcon sx={{ fontSize: 24, color: "#ffb599" }} />
                <Typography variant="body2">
                  <Link
                    href="https://maps.google.com/?q=Hay+El+Arouk,+Rue+Colonel+El+Houssas,+M%27Sila,+Algeria"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={linkSx as React.CSSProperties}
                  >
                    {t("footer.viewOnMaps")}
                  </Link>
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, color: "#ebe8e1", mt: 2 }}>
                <LanguageSwitcher />
              </Box>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: { xs: 5, sm: 6 }, borderColor: "rgba(255,255,255,0.1)" }} />

        <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" alignItems="center" spacing={3} flexWrap="wrap">
          <Typography variant="body2" color="#a0a0a0">
            {t("footer.copyright", { year: currentYear })}
          </Typography>
          <Typography variant="caption" color="#777">
            {t("footer.builtFor")}
          </Typography>
          <Stack direction="row" spacing={2}>
            <Typography variant="caption" color="#777">
              {t("footer.owner")}
            </Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}