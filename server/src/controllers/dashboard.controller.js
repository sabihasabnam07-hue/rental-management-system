// HTTP layer for the dashboard.
import * as service from "../services/dashboard.service.js";
import sendSuccess from "../utils/sendSuccess.js";

export const stats = async (req, res) => sendSuccess(res, "Dashboard statistics", await service.stats(req.user));
export const recentProperties = async (req, res) => sendSuccess(res, "Recent properties", await service.recentProperties(req.user));
export const recentBookings = async (req, res) => sendSuccess(res, "Recent bookings", await service.recentBookings(req.user));
