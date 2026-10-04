import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import multer from "multer";

interface ApiError extends Error {
  statusCode?: number;
  code?: string;
  errors?: unknown;
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof ZodError) {
    res.status(400).json({ message: "Validation failed", code: "VALIDATION_ERROR", errors: err.flatten() });
    return;
  }

  if (err instanceof multer.MulterError) {
    const msg = err.code === "LIMIT_FILE_SIZE" ? "File too large (max 5MB)" : err.message;
    res.status(400).json({ message: msg, code: "FILE_UPLOAD_ERROR" });
    return;
  }

  // Invalid ObjectId / CastError from Mongoose
  if (err && typeof err === "object" && "name" in err && (err as { name: string }).name === "CastError") {
    res.status(400).json({ message: "Invalid id", code: "INVALID_ID" });
    return;
  }

  if (err instanceof SyntaxError && "status" in (err as unknown as Record<string, unknown>)) {
    res.status(400).json({ message: "Invalid JSON", code: "INVALID_JSON" });
    return;
  }

  const e = err as Record<string, unknown>;
  const statusCode = typeof e.statusCode === "number" ? e.statusCode : 500;
  const code = typeof e.code === "string" ? e.code : "INTERNAL_ERROR";
  const message = typeof e.message === "string" && statusCode !== 500 ? e.message : "Internal server error";

  // Avoid leaking internals in production
  if (statusCode === 500) console.error("[error]", err);

  const body: Record<string, unknown> = { message, code };
  // Only expose validation errors for 4xx
  if (e.errors && statusCode < 500) body.errors = e.errors;
  res.status(statusCode).json(body);
}

export function notFound(_req: Request, res: Response): void {
  res.status(404).json({ message: "Not found", code: "NOT_FOUND" });
}