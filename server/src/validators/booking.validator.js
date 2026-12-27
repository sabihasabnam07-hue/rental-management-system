// Rules for booking data, status changes and booking filters.
import { z } from "zod";
import { BOOKING_STATUSES } from "../models/Booking.js";
import { date, list, number, objectId, optional, paging } from "./common.js";

const fields = {
  moveInDate: date("Move-in date"),
  moveOutDate: z.preprocess((v) => (v === "" ? null : v), z.union([z.null(), date("Move-out date")])).optional(),
  monthlyRent: number("Monthly rent", 1).optional(),
  securityDeposit: number("Security deposit"),
};

export const createBookingSchema = z.object({ property: objectId("property"), tenant: objectId("tenant"), ...fields });
export const updateBookingSchema = z.object({ tenant: objectId("tenant"), ...fields }).partial();
export const statusSchema = z.object({ status: z.enum(["Approved", "Rejected", "Completed"], { error: "Choose Approved, Rejected or Completed" }) });
export const bookingQuerySchema = z.object({
  ...paging,
  status: list(BOOKING_STATUSES),
  property: optional(objectId("property")),
  from: optional(date("From date")),
  to: optional(date("To date")),
});
