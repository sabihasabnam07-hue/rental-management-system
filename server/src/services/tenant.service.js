// Tenant CRUD and search. A user sees only the tenants they added; an admin sees all.
import Booking from "../models/Booking.js";
import Tenant from "../models/Tenant.js";
import ApiError from "../utils/ApiError.js";
import { assertOwnerOrAdmin, isAdmin } from "../utils/permissions.js";
import { contains, paginate } from "../utils/query.js";
import { deleteImage, saveWithImage } from "./upload.service.js";

export function list(q, user) {
  const filter = isAdmin(user) ? {} : { user: user._id };
  if (q.search) filter.$or = ["fullName", "email", "phone"].map((field) => ({ [field]: contains(q.search) }));
  if (q.name) filter.fullName = contains(q.name);
  if (q.email) filter.email = contains(q.email);
  if (q.phone) filter.phone = contains(q.phone);
  return paginate(Tenant.find(filter).sort({ createdAt: -1 }), filter, q);
}

export async function getById(id, user, select = "") {
  const tenant = await Tenant.findById(id).select(select);
  if (!tenant) throw new ApiError(404, "Tenant not found");
  assertOwnerOrAdmin(tenant.user, user, "You can only access your own tenants");
  return tenant;
}

export const create = (data, file, user) =>
  saveWithImage(new Tenant({ ...data, user: user._id }), file, "tenants", "profileImage", "profileImageId");

export async function update(id, data, file, user) {
  const tenant = await getById(id, user, "+profileImageId");
  tenant.set(data);
  return saveWithImage(tenant, file, "tenants", "profileImage", "profileImageId");
}

export async function remove(id, user) {
  const tenant = await getById(id, user, "+profileImageId");
  if (await Booking.exists({ tenant: id, status: { $in: ["Approved", "Completed"] } }))
    throw new ApiError(409, "This tenant has rental history and cannot be deleted");
  await Booking.deleteMany({ tenant: id });
  await tenant.deleteOne();
  await deleteImage(tenant.profileImageId);
}
