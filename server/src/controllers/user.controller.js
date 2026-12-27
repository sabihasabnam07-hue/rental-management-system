// HTTP layer for the admin user list.
import * as userService from "../services/user.service.js";
import sendSuccess from "../utils/sendSuccess.js";

export const getUsers = async (req, res) => sendSuccess(res, "Users", await userService.getAllUsers());
