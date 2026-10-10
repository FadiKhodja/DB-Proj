import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { upload } from "../middleware/upload";
import * as ctrl from "../controllers/clientController";

const router = Router();

// All client management is admin-only; public registration has its own endpoint
router.use(authenticate);

const multiUpload = upload.fields([
  { name: "documentImage", maxCount: 1 },
  { name: "familyBookImage", maxCount: 1 },
]);

router.get("/", ctrl.listClients);
router.post("/", multiUpload, ctrl.createClient);
router.get("/:id", ctrl.getClient);
router.get("/:id/export-docx", ctrl.exportClientCardDocx);
router.patch("/:id/blacklist", ctrl.toggleBlacklist);
router.patch("/:id", multiUpload, ctrl.updateClient);
router.delete("/:id", ctrl.deleteClient);

export default router;
