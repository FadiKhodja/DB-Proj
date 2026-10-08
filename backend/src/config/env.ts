import dotenv from "dotenv";
dotenv.config();

function required(key: string, fallback?: string): string {
  const val = process.env[key] ?? fallback;
  if (!val) throw new Error(`Missing required env var: ${key}`);
  return val;
}

const DEFAULT_MONGODB_URI = "mongodb+srv://fadimouhaned_db_user:rspDCJotsDifvt59@cluster0.qcqrujo.mongodb.net/msila-motel?appName=Cluster0";
const DEFAULT_JWT_SECRET = "K8mN2pQ9vX5zL3wR7tY1uI6oP0aS4dFgHjKlZxCVbNmQwErTyUiOp";

export const env = {
  port: parseInt(process.env.PORT ?? "5000", 10),
  nodeEnv: process.env.NODE_ENV ?? "development",
  mongodbUri: process.env.MONGODB_URI || DEFAULT_MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET || DEFAULT_JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "7d",
  bcryptRounds: parseInt(process.env.BCRYPT_ROUNDS ?? "10", 10),
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME ?? "",
    apiKey: process.env.CLOUDINARY_API_KEY ?? "",
    apiSecret: process.env.CLOUDINARY_API_SECRET ?? "",
  },
  corsOrigins: (process.env.CORS_ORIGINS ?? "http://localhost:3000")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
  isProd: process.env.NODE_ENV === "production",
};
