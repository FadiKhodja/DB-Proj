export function getApiUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_API_URL;
  if (typeof window !== "undefined") {
    if (envUrl && !(envUrl.includes("localhost") && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1")) {
      return envUrl;
    }
    return `${window.location.origin}/api`;
  }
  return envUrl ?? "http://localhost:5000/api";
}

export const API_URL = typeof window !== "undefined"
  ? (process.env.NEXT_PUBLIC_API_URL && !(process.env.NEXT_PUBLIC_API_URL.includes("localhost") && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1")
      ? process.env.NEXT_PUBLIC_API_URL
      : `${window.location.origin}/api`)
  : (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api");

type FetchOptions = RequestInit & { params?: Record<string, string | number | boolean | undefined> };

function buildUrl(path: string, params?: FetchOptions["params"]): string {
  const baseUrl = getApiUrl();
  const cleanPath = path.startsWith("/") ? path : `/${path}`;

  let fullUrl: string;
  if (baseUrl.startsWith("http://") || baseUrl.startsWith("https://")) {
    fullUrl = `${baseUrl.replace(/\/$/, "")}${cleanPath}`;
  } else {
    const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    const prefix = baseUrl.startsWith("/") ? baseUrl : `/${baseUrl}`;
    fullUrl = `${origin}${prefix.replace(/\/$/, "")}${cleanPath}`;
  }

  const url = new URL(fullUrl);
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== "") url.searchParams.set(k, String(v));
    }
  }
  return url.toString();
}

function getAuthHeader(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function handleUnauthorized(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("token");
    window.location.href = "/admin/login";
  }
}

export async function apiFetch<T>(path: string, options: FetchOptions = {}): Promise<T> {
  const { params, headers, ...init } = options;
  const res = await fetch(buildUrl(path, params), {
    ...init,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...getAuthHeader(), ...(headers as Record<string, string>) },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({ message: res.statusText }));
    if (res.status === 401) {
      handleUnauthorized();
    }
    throw new ApiError(body.message ?? "Request failed", res.status, body);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export async function apiUpload<T>(path: string, formData: FormData): Promise<T> {
  const res = await fetch(buildUrl(path), {
    method: "POST",
    credentials: "include",
    headers: { ...getAuthHeader() },
    body: formData,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({ message: res.statusText }));
    if (res.status === 401) {
      handleUnauthorized();
    }
    throw new ApiError(body.message ?? "Upload failed", res.status, body);
  }
  return res.json() as Promise<T>;
}

export class ApiError extends Error {
  status: number;
  body: unknown;
  code?: string;
  constructor(message: string, status: number, body: unknown) {
    super(message);
    this.status = status;
    this.body = body;
    if (body && typeof body === "object" && "code" in body) {
      this.code = (body as Record<string, unknown>).code as string;
    }
  }
}