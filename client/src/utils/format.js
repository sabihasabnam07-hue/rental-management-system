// Display helpers.
export const taka = (n) => `৳${Number(n ?? 0).toLocaleString("en-IN")}`;
// Calendar dates are stored at midnight UTC, so format them in UTC
export const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : "Not set";
export const toInputDate = (d) => (d ? new Date(d).toISOString().slice(0, 10) : "");
export const toFormData = (values, file, fileField) => {
  const form = new FormData();
  Object.entries(values).forEach(([key, value]) => value !== undefined && form.append(key, value));
  if (file) form.append(fileField, file);
  return form;
};
