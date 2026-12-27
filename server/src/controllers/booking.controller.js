// HTTP layer for booking requests.
import * as service from "../services/booking.service.js";
import sendSuccess from "../utils/sendSuccess.js";

export const list = async (req, res) => sendSuccess(res, "Booking list", await service.list(req.valid.query, req.user));
export const getOne = async (req, res) => sendSuccess(res, "Booking details", await service.getById(req.params.id, req.user));
export const create = async (req, res) =>
  sendSuccess(res, "Booking created successfully", await service.create(req.valid.body, req.user), 201);
export const update = async (req, res) =>
  sendSuccess(res, "Booking updated successfully", await service.update(req.params.id, req.valid.body, req.user));
export const changeStatus = async (req, res) =>
  sendSuccess(res, `Booking ${req.valid.body.status.toLowerCase()}`, await service.changeStatus(req.params.id, req.valid.body.status, req.user));
export const remove = async (req, res) => {
  await service.remove(req.params.id, req.user);
  sendSuccess(res, "Booking cancelled");
};
