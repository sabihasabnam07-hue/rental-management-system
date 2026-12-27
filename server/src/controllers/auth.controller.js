// HTTP layer for authentication.
import * as authService from "../services/auth.service.js";
import sendSuccess from "../utils/sendSuccess.js";

export const register = async (req, res) =>
  sendSuccess(res, "Account created", await authService.register(req.valid.body), 201);

export const login = async (req, res) => sendSuccess(res, "Logged in", await authService.login(req.valid.body));

export const logout = async (req, res) => {
  await authService.logout(req.user._id);
  sendSuccess(res, "Logged out");
};

export const me = async (req, res) => sendSuccess(res, "Profile", authService.toPublic(req.user));

export const updateMe = async (req, res) =>
  sendSuccess(res, "Profile updated", await authService.updateProfile(req.user._id, req.valid.body, req.file));
