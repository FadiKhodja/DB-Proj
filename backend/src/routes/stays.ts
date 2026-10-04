import { Router } from "express";
import { authenticate } from "../middleware/auth";
import * as ctrl from "../controllers/stayController";

const router = Router();

router.use(authenticate);

router.get("/", ctrl.listStays);
router.post("/", ctrl.createStay);
router.get("/:id", ctrl.getStay);
router.patch("/:id", ctrl.updateStay);
router.post("/:id/check-in", ctrl.checkIn);
router.post("/:id/check-out", ctrl.checkOut);
router.post("/:id/cancel", ctrl.cancelStay);

export default router;
