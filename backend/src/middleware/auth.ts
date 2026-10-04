import { Request, Response, NextFunction } from "express";
import { verifyToken, JwtPayload } from "../utils/jwt";

export interface AuthRequest extends Request {
  admin?: JwtPayload;
}

export function authenticate(req: AuthRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  const cookieToken = (req as unknown as { cookies?: Record<string, string> }).cookies?.token;
  let token: string | undefined;

  if (header?.startsWith("Bearer ")) token = header.slice(7);
  else if (cookieToken) token = cookieToken;

  if (!token) {
    res.status(401).json({ message: "Authentication required", code: "NOT_AUTHENTICATED" });
    return;
  }
  try {
    req.admin = verifyToken(token);
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token", code: "INVALID_OR_EXPIRED_TOKEN" });
  }
}

export function authorize(...roles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.admin || (roles.length && !roles.includes(req.admin.role))) {
      res.status(403).json({ message: "Forbidden", code: "FORBIDDEN" });
      return;
    }
    next();
  };
}