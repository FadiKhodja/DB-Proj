"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getToken } from "../lib/auth";
import { apiFetch } from "../lib/api";

export function useAuthGuard() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = getToken();
    if (!token) { router.replace("/login"); return; }
    apiFetch<{ id: string }>("/auth/me").then(() => setReady(true)).catch(() => router.replace("/login"));
  }, [router]);

  return ready;
}
