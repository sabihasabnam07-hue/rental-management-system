// Authentication requests.
import api, { unwrap } from "./api";

export const authService = {
  register: (body) => api.post("/auth/register", body).then(unwrap),
  login: (body) => api.post("/auth/login", body).then(unwrap),
  logout: () => api.post("/auth/logout"),
  me: () => api.get("/auth/me").then(unwrap),
  updateMe: (form) => api.put("/auth/me", form).then(unwrap),
};
