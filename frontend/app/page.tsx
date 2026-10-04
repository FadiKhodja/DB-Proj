import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Link from "next/link";
import HotelIcon from "@mui/icons-material/Hotel";

export default function HomePage() {
  return (
    <Container maxWidth="md">
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        minHeight="100vh"
        gap={5}
        py={8}
        px={3}
        textAlign="center"
      >
        <Box>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 96,
              height: 96,
              borderRadius: 3,
              background: "linear-gradient(135deg, #6f331a 0%, #8c4a2f 100%)",
              mb: 4,
              boxShadow: "0 8px 24px rgba(111,51,26,0.3)",
            }}
          >
            <HotelIcon sx={{ fontSize: 48, color: "#fff" }} />
          </Box>
          <Typography variant="h1" fontWeight={700} color="text.primary">
            M&apos;Sila Motel
          </Typography>
          <Typography variant="h5" color="text.secondary" mt={2} fontWeight={400}>
            Management System — M&apos;Sila, Algeria
          </Typography>
        </Box>
        <Stack direction="row" spacing={2} flexWrap="wrap" justifyContent="center">
          <Button
            variant="contained"
            component={Link}
            href="/register"
            size="large"
            startIcon={<HotelIcon />}
          >
            Client Registration
          </Button>
          <Button
            variant="outlined"
            component={Link}
            href="/login"
            size="large"
          >
            Admin Login
          </Button>
          <Button
            variant="outlined"
            component={Link}
            href="/admin/dashboard"
            size="large"
          >
            Dashboard
          </Button>
        </Stack>
        <Typography variant="caption" color="text.secondary" sx={{ mt: 4, maxWidth: 600 }}>
          Warm hospitality meets professional management. Built for Motel El Hodna in M&apos;Sila.
        </Typography>
      </Box>
    </Container>
  );
}