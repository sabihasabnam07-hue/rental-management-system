// A rental request and its lifecycle.
import mongoose from "mongoose";

export const BOOKING_STATUSES = ["Pending", "Approved", "Rejected", "Completed"];

const ref = (model) => ({ type: mongoose.Schema.Types.ObjectId, ref: model, required: true });

const bookingSchema = new mongoose.Schema(
  {
    property: ref("Property"),
    tenant: ref("Tenant"),
    bookingDate: { type: Date, required: true, default: Date.now },
    moveInDate: { type: Date, required: true },
    moveOutDate: { type: Date, default: null },
    monthlyRent: { type: Number, required: true, min: 1 },
    securityDeposit: { type: Number, required: true, min: 0 },
    status: { type: String, enum: BOOKING_STATUSES, default: "Pending" },
    createdBy: ref("User"),
  },
  { timestamps: true }
);

// Database-level guarantee: at most one Approved booking per property
bookingSchema.index({ property: 1 }, { unique: true, partialFilterExpression: { status: "Approved" } });

export default mongoose.model("Booking", bookingSchema);
