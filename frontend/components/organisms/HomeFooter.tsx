"use client";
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

const footerLinks = {
  navigation: [
    { href: "/register", label: "Guest Registration" },
    { href: "/admin/dashboard", label: "Admin Dashboard" },
    { href: "/login", label: "Staff Login" },
  ],
  services: [
    { href: "/register", label: "Book a Room" },
    { href: "/register", label: "Extended Stay" },
    { href: "/register", label: "Group Booking" },
    { href: "/register", label: "Special Requests" },
  ],
  legal: [
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
    { href: "#", label: "Cookie Policy" },
  ],
};

const contactInfo = {
  name: "مرقد بني حماد",
  nameEn: "Beni Hammad Residence",
  address: "حي العرقوب، شارع العقيد الحواس، المسيلة، الجزائر",
  phones: ["035 36 27 61", "06 63 27 48 16"],
  email: "contact@benihammad.dz",
  hours: "Reception: 24/7",
  checkIn: "Check-in: 14:00",
  checkOut: "Check-out: 12:00",
};

const linkSx = {
  color: "#ebe8e1",
  textDecoration: "none",
  "&:hover": { color: "#ffb599" },
  display: "block",
  lineHeight: 1.6,
};

export default function HomeFooter() {
  const currentYear = new Date().getFullYear();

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
                {contactInfo.name}
              </Typography>
              <Typography variant="body2" color="#ebe8e1" gutterBottom>
                {contactInfo.nameEn}
              </Typography>
              <Typography variant="body2" color="#a0a0a0" paragraph sx={{ fontStyle: "italic" }}>
                Warm hospitality meets professional management in the heart of M&apos;Sila.
              </Typography>
            </Box>

            <Stack spacing={1.5} sx={{ mt: 3, pt: 3, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
              <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, color: "#ebe8e1" }}>
                <LocationOnIcon sx={{ fontSize: 20, mt: 0.5, color: "#ffb599", flexShrink: 0 }} />
                <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                  {contactInfo.address}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, color: "#ebe8e1" }}>
                <PhoneIcon sx={{ fontSize: 20, color: "#ffb599", flexShrink: 0 }} />
                <Box>
                  {contactInfo.phones.map((phone, i) => (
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
                  <Link href={`mailto:${contactInfo.email}`} style={linkSx as React.CSSProperties}>
                    {contactInfo.email}
                  </Link>
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, color: "#ebe8e1" }}>
                <AccessTimeIcon sx={{ fontSize: 20, color: "#ffb599", flexShrink: 0 }} />
                <Box>
                  <Typography variant="body2" sx={{ lineHeight: 1.6 }}>{contactInfo.hours}</Typography>
                  <Typography variant="body2" sx={{ lineHeight: 1.6, color: "#a0a0a0" }}>{contactInfo.checkIn} · {contactInfo.checkOut}</Typography>
                </Box>
              </Box>
            </Stack>
          </Grid>

          <Grid item xs={12} sm={6} lg={2}>
            <Typography variant="h6" fontWeight={700} color="inherit" gutterBottom>
              Quick Links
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
              Services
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
              Legal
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
              Connect
            </Typography>
            <Stack spacing={1.5}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, color: "#ebe8e1" }}>
                <FacebookIcon sx={{ fontSize: 24, color: "#ffb599" }} />
                <Typography variant="body2">Facebook</Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, color: "#ebe8e1" }}>
                <WhatsAppIcon sx={{ fontSize: 24, color: "#44d62c" }} />
                <Typography variant="body2">WhatsApp</Typography>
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
                    View on Maps
                  </Link>
                </Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: { xs: 5, sm: 6 }, borderColor: "rgba(255,255,255,0.1)" }} />

        <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" alignItems="center" spacing={3} flexWrap="wrap">
          <Typography variant="body2" color="#a0a0a0">
            © {currentYear} {contactInfo.name}. All rights reserved.
          </Typography>
          <Typography variant="caption" color="#777">
            Built for Motel El Hodna in M&apos;Sila, Algeria
          </Typography>
          <Stack direction="row" spacing={2}>
            <Typography variant="caption" color="#777">
              Owner: Ben Halima
            </Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}