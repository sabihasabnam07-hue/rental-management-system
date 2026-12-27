// /api/dashboard
import { Router } from "express";
import * as c from "../controllers/dashboard.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = Router();
router.use(protect);
router.get("/stats", c.stats);
router.get("/recent-properties", c.recentProperties);
router.get("/recent-bookings", c.recentBookings);
export default router;
