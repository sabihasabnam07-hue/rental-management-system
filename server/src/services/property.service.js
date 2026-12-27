// Property CRUD, search, filtering and sorting.
import Booking from "../models/Booking.js";
import Property from "../models/Property.js";
import ApiError from "../utils/ApiError.js";
import { assertOwnerOrAdmin } from "../utils/permissions.js";
import { contains, paginate } from "../utils/query.js";
import { deleteImage, saveWithImage } from "./upload.service.js";

const SORTS = { newest: { createdAt: -1 }, rent_asc: { rentAmount: 1, _id: 1 }, rent_desc: { rentAmount: -1, _id: 1 } };
const OWNER = ["owner", "name email"];

export function buildFilter(q, user) {
  const filter = {};
  if (q.search) filter.$or = ["title", "address", "city"].map((field) => ({ [field]: contains(q.search) }));
  for (const field of ["title", "address", "city"]) if (q[field]) filter[field] = contains(q[field]);
  if (q.propertyType) filter.propertyType = q.propertyType;
  if (q.status) filter.status = { $in: q.status };
  if (q.minRent !== undefined || q.maxRent !== undefined) {
    filter.rentAmount = {
      ...(q.minRent !== undefined && { $gte: q.minRent }),
      ...(q.maxRent !== undefined && { $lte: q.maxRent }),
    };
  }
  if (q.bedrooms !== undefined) filter.bedrooms = q.bedrooms;
  if (q.mine === "true") filter.owner = user._id;
  return filter;
}

export function list(query, user) {
  const filter = buildFilter(query, user);
  return paginate(Property.find(filter).sort(SORTS[query.sort]).populate(...OWNER), filter, query);
}

async function find(id, select = "") {
  const property = await Property.findById(id).select(select);
  if (!property) throw new ApiError(404, "Property not found");
  return property;
}

export const getById = async (id) => (await find(id)).populate(...OWNER);

export const create = (data, file, user) =>
  saveWithImage(new Property({ ...data, owner: user._id }), file, "properties", "image", "imageId");

export async function update(id, data, file, user) {
  const property = await find(id, "+imageId");
  assertOwnerOrAdmin(property.owner, user, "You can only edit your own properties");
  if (data.status && data.status !== property.status && (await Booking.exists({ property: id, status: "Approved" })))
    throw new ApiError(409, "Complete the active booking before changing the status");
  property.set(data);
  return saveWithImage(property, file, "properties", "image", "imageId");
}

export async function remove(id, user) {
  const property = await find(id, "+imageId");
  assertOwnerOrAdmin(property.owner, user, "You can only delete your own properties");
  if (await Booking.exists({ property: id, status: { $in: ["Approved", "Completed"] } }))
    throw new ApiError(409, "This property has rental history. Set it to Maintenance instead of deleting it");
  await Booking.deleteMany({ property: id });
  await property.deleteOne();
  await deleteImage(property.imageId);
}
