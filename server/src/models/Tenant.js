// A person who rents. Belongs to the user who added them.
import mongoose from "mongoose";

const tenantSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxLength: 80 },
    email: { type: String, required: true, trim: true, lowercase: true, match: [/^\S+@\S+\.\S+$/, "Enter a valid email"] },
    phone: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true, maxLength: 200 },
    nidNumber: { type: String, required: true, trim: true },
    profileImage: { type: String, default: "" },
    profileImageId: { type: String, default: "", select: false },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

// The same NID cannot be added twice by the same user
tenantSchema.index({ user: 1, nidNumber: 1 }, { unique: true });

export default mongoose.model("Tenant", tenantSchema);
