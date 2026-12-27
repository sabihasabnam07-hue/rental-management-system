// 404 handler and the global error handler. Express 5 forwards async errors here automatically.
import ApiError from "../utils/ApiError.js";

export const notFound = (req, res, next) => next(new ApiError(404, `Route not found: ${req.originalUrl}`));

export const errorHandler = (err, req, res, next) => {
  let status = err.statusCode || err.status || 500;
  let message = err.message;

  if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(", ");
  } else if (err.name === "CastError") {
    status = 400;
    message = `Invalid ${err.path}`;
  } else if (err.name === "MulterError") {
    status = 400;
    message = err.code === "LIMIT_FILE_SIZE" ? "Image must be 2 MB or smaller" : "Invalid file upload";
  } else if (err.code === 11000) {
    status = 409;
    const keys = Object.keys(err.keyValue ?? {});
    message = keys.includes("nidNumber") ? "You already have a tenant with this NID number"
      : keys.includes("property") ? "This property already has an approved booking"
      : `${keys[0] ?? "Value"} already exists`;
  }

  if (status >= 500 && !(err instanceof ApiError)) {
    console.error(err);
    message = "Something went wrong";
  }

  res.status(status).json({ success: false, message, ...(err instanceof ApiError && err.errors && { errors: err.errors }) });
};
