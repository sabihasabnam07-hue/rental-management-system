// protect: verifies the JWT and sets req.user. authorize: limits a route to certain roles.
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";

export const protect = async (req, res, next) => {
  const [type, token] = (req.headers.authorization || "").split(" ");
  if (type !== "Bearer" || !token) throw new ApiError(401, "Please log in first");

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new ApiError(401, "Session expired, please log in again");
  }

  const user = await User.findById(payload.id).select("+tokenVersion");
  if (!user || user.tokenVersion !== payload.v) throw new ApiError(401, "Session expired, please log in again");
  req.user = user;
  next();
};

export const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) throw new ApiError(403, "You are not allowed to do this");
  next();
};
