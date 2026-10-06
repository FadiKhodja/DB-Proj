import { createApp } from "../backend/src/app";
import { connectDB } from "../backend/src/config/db";
import { configureCloudinary } from "../backend/src/config/cloudinary";

configureCloudinary();

const app = createApp();

export default async function handler(req: any, res: any) {
  await connectDB();
  return app(req, res);
}
