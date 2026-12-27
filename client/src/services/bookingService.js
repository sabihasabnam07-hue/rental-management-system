// Booking requests, including the status change (PATCH).
import api, { unwrap } from "./api";
import { crudService } from "./crudService";

export const bookingService = {
  ...crudService("/bookings"),
  setStatus: (id, status) => api.patch(`/bookings/${id}/status`, { status }).then(unwrap),
};
