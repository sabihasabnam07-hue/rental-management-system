// Admin user list.
import api, { unwrap } from "./api";

export const userService = { list: () => api.get("/users").then(unwrap) };
