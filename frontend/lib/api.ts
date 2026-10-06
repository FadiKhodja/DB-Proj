const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api";

type FetchOptions = RequestInit & { params?: Record<string, string | number | boolean | undefined> };

function buildUrl(path: string, params?: FetchOptions["params"]): string {
  const fullPath = `${API_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const base = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
  const url = new URL(fullPath, base);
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

export { API_URL };