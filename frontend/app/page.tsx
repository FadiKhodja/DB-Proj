import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Link from "next/link";

export default function HomePage() {
  return (
    <Container maxWidth="md">
      <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="100vh" gap={4} py={6} textAlign="center">
        <Box>
          <Typography variant="h3" fontWeight={800}>M&apos;Sila Motel</Typography>
          <Typography color="text.secondary" mt={1}>Management System — M&apos;Sila, Algeria</Typography>
        </Box>
        <Stack direction="row" spacing={2} flexWrap="wrap" justifyContent="center">
          <Button variant="contained" component={Link} href="/register" size="large">Client Registration</Button>
          <Button variant="outlined" component={Link} href="/login" size="large">Admin Login</Button>
          <Button variant="outlined" component={Link} href="/admin/dashboard" size="large">Dashboard</Button>
        </Stack>
      </Box>
    </Container>
  );
}
