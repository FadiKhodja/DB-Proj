import { Router } from "express";
import { upload } from "../middleware/upload";
import * as ctrl from "../controllers/registrationController";

const router = Router();

// Public — no auth required (mobile-friendly registration form)
router.post(
  "/",
  upload.fields([
    { name: "documentImage", maxCount: 1 },
    { name: "familyBookImage", maxCount: 1 },
  ]),
  ctrl.register
);

export default router;
