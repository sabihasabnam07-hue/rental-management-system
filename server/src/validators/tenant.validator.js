// Rules for tenant data and tenant search.
import { z } from "zod";
import { email, optional, paging, text } from "./common.js";

const fields = {
  fullName: text("Full name", 80, 3),
  email,
  phone: z.string({ error: "Phone is required" }).trim().regex(/^\+?[\d\s-]{7,20}$/, "Enter a valid phone number"),
  address: text("Address"),
  nidNumber: z.string({ error: "NID number is required" }).trim().regex(/^(\d{10}|\d{13}|\d{17})$/, "NID must be 10, 13 or 17 digits"),
};

export const createTenantSchema = z.object(fields);
export const updateTenantSchema = z.object(fields).partial();
export const tenantQuerySchema = z.object({
  ...paging,
  search: optional(z.string().trim()),
  name: optional(z.string().trim()),
  email: optional(z.string().trim()),
  phone: optional(z.string().trim()),
});
