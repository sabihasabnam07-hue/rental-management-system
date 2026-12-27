// /api/bookings
import { Router } from "express";
import * as c from "../controllers/booking.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { validate, validateId } from "../middlewares/validate.middleware.js";
import { bookingQuerySchema, createBookingSchema, statusSchema, updateBookingSchema } from "../validators/booking.validator.js";

const router = Router();
router.use(protect);
router.param("id", validateId);

router.route("/").get(validate(bookingQuerySchema, "query"), c.list).post(validate(createBookingSchema), c.create);
router.patch("/:id/status", validate(statusSchema), c.changeStatus);
router.route("/:id").get(c.getOne).put(validate(updateBookingSchema), c.update).delete(c.remove);

export default router;
