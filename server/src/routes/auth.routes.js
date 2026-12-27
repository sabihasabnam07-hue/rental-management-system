// /api/auth
import { Router } from "express";
import * as c from "../controllers/auth.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { authLimiter } from "../middlewares/rateLimit.middleware.js";
import { uploadImage } from "../middlewares/upload.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { loginSchema, profileSchema, registerSchema } from "../validators/auth.validator.js";

const router = Router();
router.post("/register", authLimiter, validate(registerSchema), c.register);
router.post("/login", authLimiter, validate(loginSchema), c.login);
router.post("/logout", protect, c.logout);
router.get("/me", protect, c.me);
router.put("/me", protect, uploadImage("profileImage"), validate(profileSchema), c.updateMe);
export default router;
