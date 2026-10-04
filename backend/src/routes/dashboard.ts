import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { Client } from "../models/Client";
import { Room } from "../models/Room";
import { Stay } from "../models/Stay";

const router = Router();
router.use(authenticate);

router.get("/", async (_req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [
      totalClients,
      availableRooms,
      occupiedRooms,
      maintenanceRooms,
      activeStays,
      todaysCheckIns,
      todaysCheckOuts,
      recentClients,
      recentStays,
    ] = await Promise.all([
      Client.countDocuments(),
      Room.countDocuments({ status: "AVAILABLE" }),
      Room.countDocuments({ status: "OCCUPIED" }),
      Room.countDocuments({ status: "MAINTENANCE" }),
      Stay.countDocuments({ status: { $in: ["RESERVED", "ACTIVE"] } }),
      Stay.countDocuments({ checkIn: { $gte: today, $lt: tomorrow }, status: { $in: ["RESERVED", "ACTIVE"] } }),
      Stay.countDocuments({ expectedCheckOut: { $gte: today, $lt: tomorrow }, status: { $in: ["RESERVED", "ACTIVE"] } }),
      Client.find().sort({ createdAt: -1 }).limit(5).lean(),
      Stay.find().populate("clientId").populate("roomId").sort({ createdAt: -1 }).limit(5).lean(),
    ]);

    res.json({
      totalClients,
      rooms: { available: availableRooms, occupied: occupiedRooms, maintenance: maintenanceRooms },
      activeStays,
      todaysCheckIns,
      todaysCheckOuts,
      recentClients,
      recentStays,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
