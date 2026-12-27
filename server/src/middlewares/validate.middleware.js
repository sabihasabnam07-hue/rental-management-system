// Validates req.body or req.query with a zod schema. The clean result is put in req.valid.
import ApiError from "../utils/ApiError.js";

export const validate = (schema, source = "body") => (req, res, next) => {
  const result = schema.safeParse(req[source] ?? {});
  if (!result.success) {
    const errors = {};
    for (const issue of result.error.issues) errors[issue.path.join(".") || "form"] ??= issue.message;
    throw new ApiError(400, Object.values(errors).join(", "), errors);
  }
  req.valid = { ...req.valid, [source]: result.data };
  next();
};

export const validateId = (req, res, next, id) => {
  if (!/^[a-f\d]{24}$/i.test(id)) throw new ApiError(400, "Invalid id");
  next();
};
