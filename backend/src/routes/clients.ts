import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { upload } from "../middleware/upload";
import * as ctrl from "../controllers/clientController";

const router = Router();

// All client management is admin-only; public registration has its own endpoint
router.use(authenticate);

router.get("/", ctrl.listClients);
router.post("/", upload.single("documentImage"), ctrl.createClient);
router.get("/:id", ctrl.getClient);
router.patch("/:id", upload.single("documentImage"), ctrl.updateClient);
router.delete("/:id", ctrl.deleteClient);

export default router;
