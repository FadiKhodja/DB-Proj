import { Router } from "express";
import { authenticate } from "../middleware/auth";
import * as ctrl from "../controllers/roomController";

const router = Router();

router.get("/", ctrl.listRooms);
router.get("/:id", ctrl.getRoom);

// Mutations require auth
router.post("/", authenticate, ctrl.createRoom);
router.patch("/:id", authenticate, ctrl.updateRoom);
router.delete("/:id", authenticate, ctrl.deleteRoom);

export default router;
