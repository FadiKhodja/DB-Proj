import { Router } from "express";
import { upload } from "../middleware/upload";
import * as ctrl from "../controllers/registrationController";

const router = Router();

// Public — no auth required (mobile-friendly registration form)
router.post("/", upload.single("documentImage"), ctrl.register);

export default router;
