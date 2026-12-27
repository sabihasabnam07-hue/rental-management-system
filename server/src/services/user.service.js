// Admin-only user list.
import User from "../models/User.js";

export const getAllUsers = () => User.find().sort("-createdAt");
