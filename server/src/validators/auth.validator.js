// Rules for register, login and profile update.
import { z } from "zod";
import { email, text } from "./common.js";

const password = z.string({ error: "Password is required" })
  .min(8, "Password must be at least 8 characters")
  .max(72, "Password must be at most 72 characters"); // bcrypt reads only 72 bytes

export const registerSchema = z.object({ name: text("Name", 50, 3), email, password });
export const loginSchema = z.object({ email, password: z.string({ error: "Password is required" }).min(1, "Password is required") });
export const profileSchema = z.object({ name: text("Name", 50, 3) });
