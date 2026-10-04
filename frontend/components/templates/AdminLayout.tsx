"use client";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Navbar from "../organisms/Navbar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box minHeight="100vh" bgcolor="background.default">
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 3 }}>
        {children}
      </Container>
    </Box>
  );
}
