// A rentable property.
import mongoose from "mongoose";

export const PROPERTY_TYPES = ["Apartment", "House", "Room", "Commercial"];
export const PROPERTY_STATUSES = ["Available", "Rented", "Maintenance"];

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxLength: 120 },
    description: { type: String, required: true, trim: true, maxLength: 2000 },
    propertyType: { type: String, required: true, enum: PROPERTY_TYPES },
    address: { type: String, required: true, trim: true, maxLength: 200 },
    city: { type: String, required: true, trim: true, maxLength: 60 },
    rentAmount: { type: Number, required: true, min: 1 },
    bedrooms: { type: Number, required: true, min: 0 },
    bathrooms: { type: Number, required: true, min: 0 },
    area: { type: Number, required: true, min: 1 }, // square feet
    image: { type: String, default: "" },
    imageId: { type: String, default: "", select: false },
    amenities: { type: [String], default: [] },
    status: { type: String, enum: PROPERTY_STATUSES, default: "Available" },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  },
  { timestamps: true }
);

export default mongoose.model("Property", propertySchema);
