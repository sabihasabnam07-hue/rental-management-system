// Error with an HTTP status. Usage: throw new ApiError(404, "Property not found")
export default class ApiError extends Error {
  constructor(statusCode, message, errors) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors; // optional { field: message }
  }
}
