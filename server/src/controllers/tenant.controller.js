// HTTP layer for tenant requests.
import * as service from "../services/tenant.service.js";
import sendSuccess from "../utils/sendSuccess.js";

export const list = async (req, res) => sendSuccess(res, "Tenant list", await service.list(req.valid.query, req.user));

export const getOne = async (req, res) => sendSuccess(res, "Tenant details", await service.getById(req.params.id, req.user));

export const create = async (req, res) =>
  sendSuccess(res, "Tenant created successfully", await service.create(req.valid.body, req.file, req.user), 201);

export const update = async (req, res) =>
  sendSuccess(res, "Tenant updated successfully", await service.update(req.params.id, req.valid.body, req.file, req.user));

export const remove = async (req, res) => {
  await service.remove(req.params.id, req.user);
  sendSuccess(res, "Tenant deleted successfully");
};
