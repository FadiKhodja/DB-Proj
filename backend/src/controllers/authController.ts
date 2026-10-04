import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import { Admin } from "../models/Admin";
import { signToken } from "../utils/jwt";
import { loginSchema } from "../validators/auth";
import { env } from "../config/env";

export async function login(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { email, password } = loginSchema.parse(req.body);
    const admin = await Admin.findOne({ email }).select("+passwordHash");
    if (!admin) {
      res.status(401).json({ message: "Invalid credentials", code: "INVALID_CREDENTIALS" });
      return;
    }
    const ok = await bcrypt.compare(password, admin.passwordHash);
    if (!ok) {
      res.status(401).json({ message: "Invalid credentials", code: "INVALID_CREDENTIALS" });
      return;
    }
    admin.lastLogin = new Date();
    await admin.save();

    const token = signToken({ adminId: String(admin._id), email: admin.email, role: admin.role });

    // Also set httpOnly cookie for convenience (frontend may use header instead)
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: env.isProd,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      token,
      admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (err) {
    next(err);
  }
}

export async function me(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const adminId = (req as unknown as { admin?: { adminId: string } }).admin?.adminId;
    if (!adminId) {
      res.status(401).json({ message: "Not authenticated", code: "NOT_AUTHENTICATED" });
      return;
    }
    const admin = await Admin.findById(adminId).lean();
    if (!admin) {
      res.status(404).json({ message: "Admin not found", code: "NOT_FOUND" });
      return;
    }
    res.json({ id: admin._id, name: admin.name, email: admin.email, role: admin.role });
  } catch (err) {
    next(err);
  }
}

export async function logout(_req: Request, res: Response): Promise<void> {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
}