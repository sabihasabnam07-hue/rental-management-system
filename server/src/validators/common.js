// Reusable zod field rules.
import { z } from "zod";

export const text = (label, max = 200, min = 1) =>
  z.string({ error: `${label} is required` }).trim()
    .min(min, min === 1 ? `${label} is required` : `${label} must be at least ${min} characters`)
    .max(max, `${label} is too long`);

export const email = z.string({ error: "Email is required" }).trim().toLowerCase().pipe(z.email("Enter a valid email"));

// Accepts 12 or "12"; rejects "", null and text
export const number = (label, min = 0) =>
  z.preprocess(
    (v) => (typeof v === "string" && v.trim() !== "" ? Number(v) : v),
    z.number({ error: `${label} must be a number` }).min(min, `${label} must be at least ${min}`)
  );

export const date = (label) =>
  z.preprocess(
    (v) => (typeof v === "string" && v ? new Date(v) : v),
    z.date({ error: `${label} must be a valid date` })
  );

export const objectId = (label = "id") => z.string({ error: `${label} is required` }).regex(/^[a-f\d]{24}$/i, `Invalid ${label}`);

// Query strings: an empty value means "no filter"
export const optional = (schema) => z.preprocess((v) => (v === "" ? undefined : v), schema.optional());

export const paging = {
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(9),
};

// "Pending,Approved" -> ["Pending", "Approved"]
export const list = (values) =>
  optional(z.preprocess((v) => (typeof v === "string" ? v.split(",") : v), z.array(z.enum(values))));
