// Rules for property data and property search. Unknown keys (such as owner) are dropped.
import { z } from "zod";
import { PROPERTY_STATUSES, PROPERTY_TYPES } from "../models/Property.js";
import { list, number, optional, paging, text } from "./common.js";

const amenities = z.preprocess(
  (v) => (typeof v === "string" ? v.split(",") : v),
  z.array(z.string().trim().max(40)).max(20).transform((a) => [...new Set(a.filter(Boolean))])
);

const fields = {
  title: text("Title", 120, 3),
  description: text("Description", 2000, 10),
  propertyType: z.enum(PROPERTY_TYPES, { error: "Choose a property type" }),
  address: text("Address"),
  city: text("City", 60),
  rentAmount: number("Rent", 1),
  bedrooms: number("Bedrooms"),
  bathrooms: number("Bathrooms"),
  area: number("Area", 1),
};
// "Rented" is set only by approving a booking
const status = z.enum(["Available", "Maintenance"], { error: "Status can be Available or Maintenance" });

export const createPropertySchema = z.object({ ...fields, amenities: amenities.default([]), status: status.optional() });
export const updatePropertySchema = z.object({ ...fields, amenities, status }).partial();

export const propertyQuerySchema = z.object({
  ...paging,
  search: optional(z.string().trim()),
  title: optional(z.string().trim()),
  address: optional(z.string().trim()),
  city: optional(z.string().trim()),
  propertyType: optional(z.enum(PROPERTY_TYPES)),
  status: list(PROPERTY_STATUSES),
  minRent: optional(number("Minimum rent")),
  maxRent: optional(number("Maximum rent")),
  bedrooms: optional(number("Bedrooms")),
  mine: optional(z.enum(["true", "false"])),
  sort: z.enum(["newest", "rent_asc", "rent_desc"]).default("newest"),
});
