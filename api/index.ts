import { createApp } from "../backend/src/app";
import { connectDB } from "../backend/src/config/db";
import { configureCloudinary } from "../backend/src/config/cloudinary";

configureCloudinary();

const app = createApp();

export default async function handler(req: any, res: any) {
  try {
    await connectDB();
  } catch (err: any) {
    console.error("[Vercel API] MongoDB Connection Error:", err);
    return res.status(500).json({
      message: "Database Connection Failed",
      error: err?.message || String(err),
    });
  }
  return app(req, res);
}
