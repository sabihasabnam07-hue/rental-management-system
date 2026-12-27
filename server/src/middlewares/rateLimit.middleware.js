// Limits repeated requests from one IP address.
import { rateLimit } from "express-rate-limit";

const make = (limit, message) =>
  rateLimit({ windowMs: 15 * 60 * 1000, limit, standardHeaders: "draft-8", legacyHeaders: false, message: { success: false, message } });

export const apiLimiter = make(600, "Too many requests, try again later");
export const authLimiter = make(20, "Too many attempts, try again after 15 minutes");
