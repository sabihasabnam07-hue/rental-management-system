// Registration, login, logout and profile logic.
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import { saveWithImage } from "./upload.service.js";

const signToken = (user) =>
  jwt.sign({ id: user._id, v: user.tokenVersion }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });

// Only these fields ever leave the server
export const toPublic = ({ _id, name, email, role, profileImage, createdAt }) =>
  ({ _id, name, email, role, profileImage, createdAt });

export async function register({ name, email, password }) {
  if (await User.exists({ email })) throw new ApiError(409, "Email already registered");
  // role is not taken from the request, so nobody can register as admin
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 12) });
  return { user: toPublic(user), token: signToken(user) };
}

export async function login({ email, password }) {
  const user = await User.findOne({ email }).select("+password +tokenVersion");
  if (!user || !(await bcrypt.compare(password, user.password))) throw new ApiError(401, "Invalid email or password");
  return { user: toPublic(user), token: signToken(user) };
}

export const logout = (userId) => User.updateOne({ _id: userId }, { $inc: { tokenVersion: 1 } });

export async function updateProfile(userId, data, file) {
  const user = await User.findById(userId).select("+profileImageId");
  user.set(data);
  // password is not selected here, so validate only the changed fields
  return toPublic(await saveWithImage(user, file, "users", "profileImage", "profileImageId"));
}
