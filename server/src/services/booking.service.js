// Booking rules: who can see or change a booking, status flow and property status.
import Booking from "../models/Booking.js";
import Property from "../models/Property.js";
import ApiError from "../utils/ApiError.js";
import { isAdmin, isSameUser } from "../utils/permissions.js";
import { paginate } from "../utils/query.js";
import * as tenantService from "./tenant.service.js";

export const POPULATE = [
  { path: "property", select: "title address city image rentAmount status owner" },
  { path: "tenant", select: "fullName email phone profileImage" },
  { path: "createdBy", select: "name email" },
];

// Allowed status changes
const NEXT = { Pending: ["Approved", "Rejected"], Approved: ["Completed"], Rejected: [], Completed: [] };

// Users see bookings they made and bookings on properties they own
export async function scopeFor(user) {
  if (isAdmin(user)) return {};
  const owned = await Property.find({ owner: user._id }).distinct("_id");
  return { $or: [{ createdBy: user._id }, { property: { $in: owned } }] };
}

const isManager = (booking, user) => isAdmin(user) || isSameUser(booking.property?.owner, user);

// Tells the frontend which buttons to show. The server still checks every action itself.
function withPermissions(booking, user) {
  const manager = isManager(booking, user);
  const creator = isSameUser(booking.createdBy, user);
  const { status } = booking;
  return {
    ...booking.toObject(),
    permissions: {
      nextStatuses: manager ? NEXT[status] : [],
      canEdit: status === "Pending" && (manager || creator),
      canDelete: isAdmin(user) || (status === "Approved" ? manager : status !== "Completed" && (manager || creator)),
    },
  };
}

async function find(id, user) {
  const booking = await Booking.findById(id).populate(POPULATE);
  if (!booking) throw new ApiError(404, "Booking not found");
  if (!isManager(booking, user) && !isSameUser(booking.createdBy, user))
    throw new ApiError(403, "You cannot access this booking");
  return booking;
}

export async function list(q, user) {
  const conditions = [await scopeFor(user)];
  if (q.status) conditions.push({ status: { $in: q.status } });
  if (q.property) conditions.push({ property: q.property });
  if (q.from || q.to) {
    const to = q.to && new Date(q.to.getTime() + 86_400_000 - 1); // include the whole last day
    conditions.push({ moveInDate: { ...(q.from && { $gte: q.from }), ...(to && { $lte: to }) } });
  }
  const filter = { $and: conditions };
  const result = await paginate(Booking.find(filter).sort({ createdAt: -1 }).populate(POPULATE), filter, q);
  return { ...result, items: result.items.map((b) => withPermissions(b, user)) };
}

export const getById = async (id, user) => withPermissions(await find(id, user), user);

function assertDates({ moveInDate, moveOutDate }) {
  if (moveOutDate && moveOutDate <= moveInDate) throw new ApiError(400, "Move-out date must be after the move-in date");
}

export async function create(data, user) {
  const property = await Property.findById(data.property);
  if (!property) throw new ApiError(404, "Property not found");
  if (property.status !== "Available") throw new ApiError(409, `This property is not available (${property.status})`);
  await tenantService.getById(data.tenant, user); // must be your own tenant
  assertDates(data);
  if (await Booking.exists({ property: data.property, tenant: data.tenant, status: "Pending" }))
    throw new ApiError(409, "This tenant already has a pending booking for this property");

  // Only the owner or an admin may offer a different rent
  const canSetRent = isAdmin(user) || isSameUser(property.owner, user);
  const monthlyRent = (canSetRent && data.monthlyRent) || property.rentAmount;
  const booking = await Booking.create({ ...data, monthlyRent, status: "Pending", createdBy: user._id });
  return getById(booking._id, user);
}

export async function update(id, data, user) {
  const booking = await find(id, user);
  if (booking.status !== "Pending") throw new ApiError(409, "Only pending bookings can be edited");
  if (data.tenant && data.tenant !== String(booking.tenant?._id)) await tenantService.getById(data.tenant, user);
  const changes = { ...data };
  if (!isManager(booking, user)) delete changes.monthlyRent;
  booking.set(changes);
  assertDates(booking);
  await booking.save();
  return getById(id, user);
}

export async function changeStatus(id, status, user) {
  const booking = await find(id, user);
  if (!isManager(booking, user)) throw new ApiError(403, "Only the property owner or an admin can change the status");
  if (!NEXT[booking.status].includes(status)) throw new ApiError(409, `A ${booking.status} booking cannot become ${status}`);

  const propertyId = booking.property?._id;
  if (status === "Approved") {
    if (!booking.tenant) throw new ApiError(409, "The tenant of this booking no longer exists");
    // Atomic claim: if two approvals arrive together, only one finds the property Available
    const claimed = await Property.findOneAndUpdate({ _id: propertyId, status: "Available" }, { status: "Rented" });
    if (!claimed) throw new ApiError(409, "This property is not available any more");
  }
  // The status condition stops the same booking being processed twice
  const changes = { status };
  if (status === "Completed" && !booking.moveOutDate && booking.moveInDate < new Date()) changes.moveOutDate = new Date();
  const updated = await Booking.findOneAndUpdate({ _id: id, status: booking.status }, changes);
  if (!updated) {
    if (status === "Approved") await releaseIfFree(propertyId);
    throw new ApiError(409, "This booking was changed by someone else. Reload and try again");
  }
  if (status === "Completed") await releaseIfFree(propertyId);
  return getById(id, user);
}

async function releaseIfFree(propertyId) {
  if (!(await Booking.exists({ property: propertyId, status: "Approved" })))
    await Property.updateOne({ _id: propertyId, status: "Rented" }, { status: "Available" });
}

// Cancel a booking
export async function remove(id, user) {
  const booking = await find(id, user);
  if (!withPermissions(booking, user).permissions.canDelete)
    throw new ApiError(403, `You cannot cancel this ${booking.status} booking`);
  const propertyId = booking.property?._id;
  await booking.deleteOne();
  if (booking.status === "Approved") await releaseIfFree(propertyId);
}
