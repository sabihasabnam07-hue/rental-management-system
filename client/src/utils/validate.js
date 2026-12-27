// Form checks in the browser. The server validates everything again.
const emailOk = (v) => /^\S+@\S+\.\S+$/.test(v.trim());
const need = (errors, values, fields) =>
  Object.entries(fields).forEach(([key, label]) => { if (!String(values[key] ?? "").trim()) errors[key] = `${label} is required`; });

export function validateAuth(v, isRegister) {
  const e = {};
  const confirm = isRegister && v.confirmPassword !== undefined;
  need(e, v, { email: "Email", password: "Password", ...(isRegister && { name: "Name" }), ...(confirm && { confirmPassword: "Confirm password" }) });
  if (!e.email && !emailOk(v.email)) e.email = "Enter a valid email";
  if (isRegister && !e.name && v.name.trim().length < 3) e.name = "Name must be at least 3 characters";
  if (isRegister && !e.password && v.password.length < 8) e.password = "Password must be at least 8 characters";
  if (isRegister && !e.password && v.password.length > 72) e.password = "Password must be at most 72 characters";
  if (confirm && !e.confirmPassword && !e.password && v.confirmPassword !== v.password)
    e.confirmPassword = "Passwords do not match";
  return e;
}

export function validateProperty(v) {
  const e = {};
  need(e, v, { title: "Title", description: "Description", propertyType: "Type", address: "Address", city: "City",
    rentAmount: "Rent", bedrooms: "Bedrooms", bathrooms: "Bathrooms", area: "Area" });
  if (!e.title && v.title.trim().length < 3) e.title = "Title must be at least 3 characters";
  if (!e.description && v.description.trim().length < 10) e.description = "Description must be at least 10 characters";
  if (!e.rentAmount && Number(v.rentAmount) < 1) e.rentAmount = "Rent must be at least 1";
  if (!e.area && Number(v.area) < 1) e.area = "Area must be at least 1";
  for (const k of ["bedrooms", "bathrooms"]) if (!e[k] && Number(v[k]) < 0) e[k] = "Cannot be negative";
  return e;
}

export function validateTenant(v) {
  const e = {};
  need(e, v, { fullName: "Full name", email: "Email", phone: "Phone", address: "Address", nidNumber: "NID number" });
  if (!e.fullName && v.fullName.trim().length < 3) e.fullName = "Full name must be at least 3 characters";
  if (!e.email && !emailOk(v.email)) e.email = "Enter a valid email";
  if (!e.phone && !/^\+?[\d\s-]{7,20}$/.test(v.phone.trim())) e.phone = "Enter a valid phone number";
  if (!e.nidNumber && !/^(\d{10}|\d{13}|\d{17})$/.test(v.nidNumber.trim())) e.nidNumber = "NID must be 10, 13 or 17 digits";
  return e;
}

export function validateBooking(v) {
  const e = {};
  need(e, v, { property: "Property", tenant: "Tenant", moveInDate: "Move-in date", securityDeposit: "Security deposit" });
  if (v.moveOutDate && v.moveOutDate <= v.moveInDate) e.moveOutDate = "Move-out must be after move-in";
  if (!e.securityDeposit && Number(v.securityDeposit) < 0) e.securityDeposit = "Cannot be negative";
  if (v.monthlyRent !== "" && Number(v.monthlyRent) < 1) e.monthlyRent = "Rent must be at least 1";
  return e;
}
