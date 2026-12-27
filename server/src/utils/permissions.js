// Ownership rules shared by the services.
import ApiError from "./ApiError.js";

export const isAdmin = (user) => user.role === "admin";

// ref may be an ObjectId or a populated document
export const isSameUser = (ref, user) => String(ref?._id ?? ref) === String(user._id);

export function assertOwnerOrAdmin(ref, user, message = "You are not allowed to do this") {
  if (!isAdmin(user) && !isSameUser(ref, user)) throw new ApiError(403, message);
}
