"use client";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";

export default function Loading({ message }: { message?: string } = {}) {
  return (
    <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" py={6} gap={2}>
      <CircularProgress color="primary" size={40} thickness={4} />
      {message && <Typography variant="body2" color="text.secondary">{message}</Typography>}
    </Box>
  );
}