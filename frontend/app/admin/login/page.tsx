"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import HotelIcon from "@mui/icons-material/Hotel";
import { apiFetch } from "@/lib/api";
import { getErrorMessage } from "@/lib/errorCodes";
import { setToken, isAuthenticated } from "@/lib/auth";
import { useT } from "@/hooks/useLocale";
import LanguageSwitcher from "@/components/organisms/LanguageSwitcher";

export default function LoginPage() {
  const router = useRouter();
  const { t } = useT();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace("/admin/dashboard");
    }
  }, [router]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch<{ token: string }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setToken(res.token);
      router.push("/admin/dashboard");
    } catch (err: unknown) {
      setError(getErrorMessage(err, t));
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Box display="flex" justifyContent="flex-end" mb={2}>
        <LanguageSwitcher />
      </Box>
      <Box textAlign="center" mb={5}>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 64,
            height: 64,
            borderRadius: 3,
            background: "linear-gradient(135deg, #6f331a 0%, #8c4a2f 100%)",
            mb: 3,
            boxShadow: "0 6px 16px rgba(111,51,26,0.25)",
          }}
        >
          <HotelIcon sx={{ fontSize: 32, color: "#fff" }} />
        </Box>
        <Typography variant="h3" fontWeight={700} gutterBottom>
          {t("welcomeBack")}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {t("signInToManage")}
        </Typography>
      </Box>

      <Card variant="elevation" sx={{ p: 4 }}>
        <CardContent>
          {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
          <Box component="form" onSubmit={onSubmit} display="flex" flexDirection="column" gap={2.5}>
            <TextField
              label={t("email")}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
              autoComplete="email"
              inputProps={{ autoComplete: "email" }}
            />
            <TextField
              label={t("password")}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
              autoComplete="current-password"
              inputProps={{ autoComplete: "current-password" }}
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              sx={{ mt: 1, py: 1.5 }}
            >
              {loading ? t("signingIn") : t("signIn")}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}