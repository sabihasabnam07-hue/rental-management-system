// Dashboard requests.
import api, { unwrap } from "./api";

export const dashboardService = {
  all: () =>
    Promise.all(["stats", "recent-properties", "recent-bookings"].map((p) => api.get(`/dashboard/${p}`).then(unwrap)))
      .then(([stats, properties, bookings]) => ({ stats, properties, bookings })),
};
