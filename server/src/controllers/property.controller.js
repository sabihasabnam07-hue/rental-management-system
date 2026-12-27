// HTTP layer for property requests.
import * as service from "../services/property.service.js";
import sendSuccess from "../utils/sendSuccess.js";

export const list = async (req, res) => sendSuccess(res, "Property list", await service.list(req.valid.query, req.user));

export const getOne = async (req, res) => sendSuccess(res, "Property details", await service.getById(req.params.id));

export const create = async (req, res) =>
  sendSuccess(res, "Property created successfully", await service.create(req.valid.body, req.file, req.user), 201);

export const update = async (req, res) =>
  sendSuccess(res, "Property updated successfully", await service.update(req.params.id, req.valid.body, req.file, req.user));

export const remove = async (req, res) => {
  await service.remove(req.params.id, req.user);
  sendSuccess(res, "Property deleted successfully");
};
