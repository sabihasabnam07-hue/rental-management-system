// Account that can log in.
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required"], trim: true, minLength: 3, maxLength: 50 },
    email: {
      type: String, required: [true, "Email is required"], unique: true, trim: true, lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Enter a valid email"],
    },
    password: { type: String, required: true, select: false }, // bcrypt hash, never returned by default
    role: { type: String, enum: ["admin", "user"], default: "user" },
    profileImage: { type: String, default: "" },
    profileImageId: { type: String, default: "", select: false }, // Cloudinary id, to delete old images
    tokenVersion: { type: Number, default: 0, select: false }, // raised on logout to cancel old tokens
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
