import dotenv from "dotenv";
dotenv.config();

import bcrypt from "bcryptjs";
import { connectDB, disconnectDB } from "../config/db";
import { Admin } from "../models/Admin";
import { Room } from "../models/Room";
import { env } from "../config/env";

async function seed(): Promise<void> {
  await connectDB();

  const email = process.env.SEED_ADMIN_EMAIL ?? "admin@msila.dz";
  const password = process.env.SEED_ADMIN_PASSWORD ?? "Admin123!";
  const name = process.env.SEED_ADMIN_NAME ?? "Motel Admin";

  const existing = await Admin.findOne({ email });
  if (!existing) {
    const passwordHash = await bcrypt.hash(password, env.bcryptRounds);
    await Admin.create({ name, email, passwordHash, role: "admin" });
    console.log(`[seed] Created admin: ${email} / ${password}`);
  } else {
    console.log(`[seed] Admin already exists: ${email}`);
  }

  const roomCount = await Room.countDocuments();
  if (roomCount === 0) {
    const rooms = Array.from({ length: 12 }, (_, i) => ({
      roomNumber: String(i + 1).padStart(2, "0"),
      type: i < 4 ? "SINGLE" : i < 8 ? "DOUBLE" : "SUITE",
      capacity: i < 4 ? 1 : i < 8 ? 2 : 4,
      status: "AVAILABLE",
      floor: i < 6 ? 1 : 2,
    }));
    await Room.insertMany(rooms as never);
    console.log(`[seed] Created ${rooms.length} rooms`);
  } else {
    console.log(`[seed] Rooms already exist: ${roomCount}`);
  }

  await disconnectDB();
  console.log("[seed] Done");
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
