"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import { isAuthenticated } from "@/lib/auth";

export default function AdminRootPage() {
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace("/admin/dashboard");
    } else {
      router.replace("/admin/login");
    }
  }, [router]);

  return (
    <Container maxWidth="sm" sx={{ py: 12 }}>
      <Box display="flex" justifyContent="center" alignItems="center">
        <CircularProgress color="primary" />
      </Box>
    </Container>
  );
}
