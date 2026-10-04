"use client";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function EmptyState({ message }: { message: string }) {
  return (
    <Box textAlign="center" py={6} color="text.secondary">
      <Typography variant="body2">{message}</Typography>
    </Box>
  );
}
