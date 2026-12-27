// Dashboard numbers, counted from MongoDB. Users see their own records, admins see everything.
import Booking, { BOOKING_STATUSES } from "../models/Booking.js";
import Property, { PROPERTY_STATUSES } from "../models/Property.js";
import Tenant from "../models/Tenant.js";
import { isAdmin } from "../utils/permissions.js";
import { POPULATE, scopeFor } from "./booking.service.js";

async function countByStatus(Model, filter, statuses) {
  const rows = await Model.aggregate([{ $match: filter }, { $group: { _id: "$status", count: { $sum: 1 } } }]);
  return Object.fromEntries(statuses.map((s) => [s, rows.find((r) => r._id === s)?.count ?? 0]));
}

const sum = (counts) => Object.values(counts).reduce((a, b) => a + b, 0);

export async function stats(user) {
  const propertyFilter = isAdmin(user) ? {} : { owner: user._id };
  const [propertyStatus, bookingStatus, totalTenants] = await Promise.all([
    countByStatus(Property, propertyFilter, PROPERTY_STATUSES),
    scopeFor(user).then((scope) => countByStatus(Booking, scope, BOOKING_STATUSES)),
    Tenant.countDocuments(isAdmin(user) ? {} : { user: user._id }),
  ]);
  return {
    totalProperties: sum(propertyStatus),
    availableProperties: propertyStatus.Available,
    rentedProperties: propertyStatus.Rented,
    totalTenants,
    totalBookings: sum(bookingStatus),
    propertyStatus,
    bookingStatus,
  };
}

export const recentProperties = (user) =>
  Property.find(isAdmin(user) ? {} : { owner: user._id }).sort({ createdAt: -1 }).limit(4);

export const recentBookings = async (user) =>
  Booking.find(await scopeFor(user)).sort({ createdAt: -1 }).limit(5).populate(POPULATE);
