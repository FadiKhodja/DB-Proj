import { createApp } from "./app";
import { connectDB } from "./config/db";
import { configureCloudinary } from "./config/cloudinary";
import { env } from "./config/env";

async function main(): Promise<void> {
  configureCloudinary();
  await connectDB();
  const app = createApp();
  app.listen(env.port, () => {
    console.log(`[server] Listening on http://localhost:${env.port} (env=${env.nodeEnv})`);
  });
}

main().catch((err) => {
  console.error("[server] Failed to start", err);
  process.exit(1);
});
