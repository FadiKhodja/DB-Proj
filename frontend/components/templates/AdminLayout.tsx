"use client";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Navbar from "../organisms/Navbar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box minHeight="100vh" sx={{ backgroundColor: "#fcf9f2" }}>
      <Navbar />
      <Container maxWidth="xl" sx={{ py: 4, px: 3 }}>
        {children}
      </Container>
    </Box>
  );
}