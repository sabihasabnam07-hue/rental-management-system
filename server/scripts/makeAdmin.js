// Usage: npm run make-admin -- you@example.com   (register that email first)
import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../src/config/db.js";
import User from "../src/models/User.js";

const email = process.argv[2]?.toLowerCase();
await connectDB();
const user = email && (await User.findOneAndUpdate({ email }, { role: "admin" }));
console.log(user ? `${email} is now an admin` : "User not found. Check the email.");
await mongoose.disconnect();
