import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof ZodError) {
    res.status(400).json({ message: "Validation failed", errors: err.flatten() });
    return;
  }

  if (err instanceof SyntaxError && "status" in (err as unknown as Record<string, unknown>)) {
    res.status(400).json({ message: "Invalid JSON" });
    return;
  }

  const e = err as Record<string, unknown>;
  const statusCode = typeof e.statusCode === "number" ? e.statusCode : 500;
  const message = typeof e.message === "string" && statusCode !== 500 ? e.message : "Internal server error";

  // Avoid leaking internals in production
  if (statusCode === 500) console.error("[error]", err);

  const body: Record<string, unknown> = { message };
  if (e.errors) body.errors = e.errors;
  res.status(statusCode).json(body);
}

export function notFound(_req: Request, res: Response): void {
  res.status(404).json({ message: "Not found" });
}
