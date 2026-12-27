// API tests. They need a running MongoDB and use a separate database whose name ends in "_test".
// Run: npm test   (change the database with MONGODB_URI_TEST)
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { v2 as cloudinary } from "cloudinary";
import mongoose from "mongoose";

Object.assign(process.env, {
  NODE_ENV: "test",
  JWT_SECRET: "test-secret-only-for-automated-tests",
  CLIENT_URL: "http://localhost:5173",
  CLOUDINARY_CLOUD_NAME: "test", CLOUDINARY_API_KEY: "test", CLOUDINARY_API_SECRET: "test",
});

// Fake Cloudinary, so tests need no account or internet
const destroyed = [];
let uploads = 0;
cloudinary.uploader.upload_stream = (options, done) => ({
  end: () => { uploads++; done(null, { secure_url: `https://res.cloudinary.com/test/${uploads}.png`, public_id: `id${uploads}` }); },
});
cloudinary.uploader.destroy = async (id) => destroyed.push(id);

const { default: app } = await import("../src/app.js");
const { default: User } = await import("../src/models/User.js");

let server, base;
const ctx = {};

before(async () => {
  const uri = process.env.MONGODB_URI_TEST || "mongodb://127.0.0.1:27017/rental_api_test";
  await mongoose.connect(uri);
  if (!mongoose.connection.name.endsWith("_test")) throw new Error("Refusing to clear a database not ending in _test");
  await mongoose.connection.dropDatabase();
  await Promise.all(Object.values(mongoose.models).map((m) => m.syncIndexes()));
  server = app.listen(0);
  base = `http://localhost:${server.address().port}/api`;
});

after(async () => {
  server.close();
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

async function call(method, path, { token, body, form } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body) headers["Content-Type"] = "application/json";
  const res = await fetch(base + path, { method, headers, body: form ?? (body && JSON.stringify(body)) });
  return { status: res.status, ...(await res.json()) };
}

const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0]);
function formData(fields, file) {
  const form = new FormData();
  for (const [k, v] of Object.entries(fields)) form.append(k, v);
  if (file) form.append(file.field, new Blob([file.data ?? PNG], { type: file.type ?? "image/png" }), "photo.png");
  return form;
}

const property = (extra = {}) => ({
  title: "Lake View Flat", description: "Two bedroom flat near the lake.", propertyType: "Apartment",
  address: "12 Lake Road", city: "Cumilla", rentAmount: 15000, bedrooms: 2, bathrooms: 2, area: 950, ...extra,
});
const tenant = (extra = {}) => ({
  fullName: "Rahim Uddin", email: "rahim@example.com", phone: "01712345678",
  address: "Kandirpar", nidNumber: "1234567890", ...extra,
});

test("register, login, me, and password safety", async () => {
  for (const name of ["owner", "agent", "stranger", "boss"]) {
    const res = await call("POST", "/auth/register", { body: { name, email: `${name}@x.com`, password: "password123", role: "admin" } });
    assert.equal(res.status, 201);
    assert.equal(res.data.user.role, "user", "role from the request must be ignored");
    assert.equal(res.data.user.password, undefined);
    ctx[name] = res.data.token;
    ctx[`${name}Id`] = res.data.user._id;
  }
  await User.updateOne({ email: "boss@x.com" }, { role: "admin" });
  const stored = await User.findOne({ email: "owner@x.com" }).select("+password");
  assert.match(stored.password, /^\$2[aby]\$/);
  assert.equal((await call("POST", "/auth/register", { body: { name: "abc", email: "OWNER@x.com", password: "password123" } })).status, 409);
  assert.equal((await call("POST", "/auth/register", { body: { name: "a", email: "bad", password: "1" } })).status, 400);
  assert.equal((await call("POST", "/auth/login", { body: { email: "owner@x.com", password: "wrong" } })).status, 401);
  assert.equal((await call("POST", "/auth/login", { body: { email: { $ne: null }, password: "password123" } })).status, 400);
  const me = await call("GET", "/auth/me", { token: ctx.owner });
  assert.equal(me.data.email, "owner@x.com");
  assert.equal((await call("GET", "/auth/me")).status, 401);
});

test("admin-only route and unknown route", async () => {
  assert.equal((await call("GET", "/users", { token: ctx.owner })).status, 403);
  const res = await call("GET", "/users", { token: ctx.boss });
  assert.equal(res.data.length, 4);
  assert.ok(res.data.every((u) => !u.password));
  assert.equal((await call("GET", "/nothing")).status, 404);
});

test("property create, image upload and validation", async () => {
  const res = await call("POST", "/properties", {
    token: ctx.owner,
    form: formData({ ...property(), amenities: "Lift, Gas, Lift", owner: ctx.strangerId }, { field: "image" }),
  });
  assert.equal(res.status, 201, res.message);
  assert.equal(res.data.owner, ctx.ownerId, "owner comes from the token");
  assert.deepEqual(res.data.amenities, ["Lift", "Gas"]);
  assert.match(res.data.image, /^https:\/\/res\.cloudinary/);
  assert.equal(res.data.imageId, undefined);
  ctx.p1 = res.data._id;

  const second = await call("POST", "/properties", { token: ctx.owner, body: property({ title: "Market Shop", address: "5 Station Road", propertyType: "Commercial", city: "Dhaka", rentAmount: 30000, bedrooms: 0 }) });
  ctx.p2 = second.data._id;

  assert.equal((await call("POST", "/properties", { token: ctx.owner, body: {} })).status, 400);
  assert.equal((await call("POST", "/properties", { token: ctx.owner, body: property({ status: "Rented" }) })).status, 400);
  const wrongType = await call("POST", "/properties", { token: ctx.owner, form: formData(property(), { field: "image", type: "text/plain" }) });
  assert.equal(wrongType.status, 400, wrongType.message);
  const fake = await call("POST", "/properties", { token: ctx.owner, form: formData(property(), { field: "image", data: Buffer.from("not an image") }) });
  assert.equal(fake.status, 400);
  const big = await call("POST", "/properties", { token: ctx.owner, form: formData(property(), { field: "image", data: Buffer.concat([PNG, Buffer.alloc(2.5 * 1024 * 1024)]) }) });
  assert.equal(big.message, "Image must be 2 MB or smaller");
});

test("property search, filters, sorting and pagination", async () => {
  const get = async (query) => (await call("GET", `/properties?${query}`, { token: ctx.owner })).data;
  assert.equal((await get("search=lake")).items.length, 1);
  assert.equal((await get("city=dha")).items.length, 1);
  assert.equal((await get("title=market&address=station")).items.length, 1);
  assert.equal((await get("propertyType=Commercial")).items.length, 1);
  assert.equal((await get("status=Available,Rented")).items.length, 2);
  assert.equal((await get("minRent=20000")).items.length, 1);
  assert.equal((await get("maxRent=20000")).items.length, 1);
  assert.equal((await get("bedrooms=0")).items.length, 1);
  assert.equal((await get("search=(")).items.length, 0);
  assert.equal((await get("minRent=&search=&status=")).items.length, 2);
  assert.equal((await get("sort=rent_desc")).items[0].rentAmount, 30000);
  assert.equal((await get("sort=rent_asc")).items[0].rentAmount, 15000);
  const page = await get("limit=1&page=2");
  assert.deepEqual(page.pagination, { page: 2, limit: 1, total: 2, pages: 2 });
});

test("property ownership rules and image replacement", async () => {
  assert.equal((await call("PUT", `/properties/${ctx.p1}`, { token: ctx.stranger, body: { rentAmount: 1 } })).status, 403);
  assert.equal((await call("DELETE", `/properties/${ctx.p1}`, { token: ctx.stranger })).status, 403);
  const res = await call("PUT", `/properties/${ctx.p1}`, { token: ctx.owner, form: formData({ rentAmount: 16000 }, { field: "image" }) });
  assert.equal(res.data.rentAmount, 16000, res.message);
  assert.equal(res.data.amenities.length, 2, "fields not sent are kept");
  assert.ok(destroyed.includes("id1"), "old image removed");
  assert.equal((await call("PUT", `/properties/${ctx.p2}`, { token: ctx.boss, body: { city: "Dhaka" } })).status, 200);
  assert.equal((await call("GET", "/properties/123", { token: ctx.owner })).status, 400);
});

test("tenant CRUD, search and privacy", async () => {
  const res = await call("POST", "/tenants", { token: ctx.agent, form: formData(tenant(), { field: "profileImage" }) });
  assert.equal(res.status, 201, res.message);
  ctx.t1 = res.data._id;
  ctx.t2 = (await call("POST", "/tenants", { token: ctx.agent, body: tenant({ fullName: "Karim Mia", email: "karim@example.com", phone: "01999999999", nidNumber: "9999999999" }) })).data._id;
  assert.equal((await call("POST", "/tenants", { token: ctx.agent, body: tenant() })).status, 409);
  for (const q of ["search=karim", "name=Karim", "email=karim@", "phone=01999"])
    assert.equal((await call("GET", `/tenants?${q}`, { token: ctx.agent })).data.items.length, 1, q);
  assert.equal((await call("GET", "/tenants", { token: ctx.stranger })).data.items.length, 0);
  assert.equal((await call("GET", `/tenants/${ctx.t1}`, { token: ctx.stranger })).status, 403);
  assert.equal((await call("PUT", `/tenants/${ctx.t1}`, { token: ctx.agent, body: { address: "Jhautola" } })).data.address, "Jhautola");
});

test("booking flow, populate, double booking and property status", async () => {
  const book = (tenantId, token = ctx.agent, extra = {}) =>
    call("POST", "/bookings", { token, body: { property: ctx.p1, tenant: tenantId, moveInDate: "2027-01-01", securityDeposit: 30000, monthlyRent: 1, ...extra } });

  assert.equal((await book(ctx.t1, ctx.stranger)).status, 403, "cannot book with another user's tenant");
  assert.equal((await book(ctx.t1, ctx.agent, { moveOutDate: "2026-01-01" })).status, 400);
  const first = await book(ctx.t1);
  assert.equal(first.status, 201, first.message);
  assert.equal(first.data.monthlyRent, 16000, "a non-owner cannot set the rent");
  assert.equal(first.data.tenant.fullName, "Rahim Uddin");
  assert.equal(first.data.property.title, "Lake View Flat");
  assert.equal((await book(ctx.t1)).status, 409, "duplicate pending booking");
  const second = await book(ctx.t2);
  const id = first.data._id;

  const edit = await call("PUT", `/bookings/${id}`, { token: ctx.agent, body: { securityDeposit: 25000, moveOutDate: "" } });
  assert.equal(edit.data.securityDeposit, 25000, edit.message);
  assert.equal((await call("PATCH", `/bookings/${id}/status`, { token: ctx.agent, body: { status: "Approved" } })).status, 403);
  assert.equal((await call("GET", `/bookings/${id}`, { token: ctx.stranger })).status, 403);

  // Two approvals at the same moment: exactly one may win
  const results = await Promise.all([first, second].map((b) =>
    call("PATCH", `/bookings/${b.data._id}/status`, { token: ctx.owner, body: { status: "Approved" } })));
  assert.deepEqual(results.map((r) => r.status).sort(), [200, 409]);
  const winner = results.find((r) => r.status === 200).data;
  const loser = [first, second].find((b) => b.data._id !== winner._id).data;
  assert.equal((await call("GET", `/properties/${ctx.p1}`, { token: ctx.owner })).data.status, "Rented");
  assert.equal((await book(ctx.t1)).status, 409, "rented property cannot be booked");
  assert.equal((await call("PUT", `/properties/${ctx.p1}`, { token: ctx.owner, body: { status: "Available" } })).status, 409);
  assert.equal((await call("DELETE", `/properties/${ctx.p1}`, { token: ctx.owner })).status, 409);
  assert.equal((await call("DELETE", `/tenants/${winner.tenant._id}`, { token: ctx.agent })).status, 409);
  assert.equal((await call("DELETE", `/bookings/${winner._id}`, { token: ctx.agent })).status, 403);

  const list = (q, token = ctx.owner) => call("GET", `/bookings?${q}`, { token });
  assert.equal((await list("status=Approved")).data.items.length, 1);
  assert.equal((await list(`property=${ctx.p1}`)).data.items.length, 2);
  assert.equal((await list("from=2027-01-01&to=2027-01-01")).data.items.length, 2);
  assert.equal((await list("from=2027-02-01")).data.items.length, 0);
  assert.equal((await list("", ctx.stranger)).data.items.length, 0);

  const done = await call("PATCH", `/bookings/${winner._id}/status`, { token: ctx.owner, body: { status: "Completed" } });
  assert.equal(done.status, 200, done.message);
  assert.equal((await call("GET", `/properties/${ctx.p1}`, { token: ctx.owner })).data.status, "Available");
  assert.equal((await call("PATCH", `/bookings/${winner._id}/status`, { token: ctx.owner, body: { status: "Approved" } })).status, 409);

  // Reject, then cancel an approved booking and check the property is freed
  assert.equal((await call("PATCH", `/bookings/${loser._id}/status`, { token: ctx.owner, body: { status: "Rejected" } })).status, 200);
  const third = await book(loser.tenant._id);
  await call("PATCH", `/bookings/${third.data._id}/status`, { token: ctx.owner, body: { status: "Approved" } });
  assert.equal((await call("DELETE", `/bookings/${third.data._id}`, { token: ctx.owner })).status, 200);
  assert.equal((await call("GET", `/properties/${ctx.p1}`, { token: ctx.owner })).data.status, "Available");
});

test("dashboard counts match the database and are per user", async () => {
  const mine = (await call("GET", "/dashboard/stats", { token: ctx.owner })).data;
  assert.equal(mine.totalProperties, 2);
  assert.equal(mine.totalBookings, 2);
  assert.equal(mine.bookingStatus.Completed, 1);
  assert.equal(mine.bookingStatus.Rejected, 1);
  const none = (await call("GET", "/dashboard/stats", { token: ctx.stranger })).data;
  assert.equal(none.totalProperties + none.totalTenants + none.totalBookings, 0);
  assert.equal((await call("GET", "/dashboard/stats", { token: ctx.boss })).data.totalTenants, 2);
  assert.equal((await call("GET", "/dashboard/recent-properties", { token: ctx.owner })).data.length, 2);
  assert.equal((await call("GET", "/dashboard/recent-bookings", { token: ctx.owner })).data.length, 2);
});

test("deletes, profile update, logout and rate limit", async () => {
  assert.equal((await call("DELETE", `/properties/${ctx.p2}`, { token: ctx.owner })).status, 200);
  const spare = (await call("POST", "/tenants", { token: ctx.agent, body: tenant({ nidNumber: "5555555555" }) })).data._id;
  assert.equal((await call("DELETE", `/tenants/${spare}`, { token: ctx.agent })).status, 200);
  const profile = await call("PUT", "/auth/me", { token: ctx.agent, form: formData({ name: "Agent Smith" }, { field: "profileImage" }) });
  assert.equal(profile.status, 200, profile.message);
  assert.equal(profile.data.name, "Agent Smith");
  assert.equal((await call("POST", "/auth/login", { body: { email: "agent@x.com", password: "password123" } })).status, 200, "password kept");
  assert.equal((await call("POST", "/auth/logout", { token: ctx.agent })).status, 200);
  assert.equal((await call("GET", "/auth/me", { token: ctx.agent })).status, 401, "old token is cancelled");
  let last;
  for (let i = 0; i < 25; i++) last = await call("POST", "/auth/login", { body: { email: "no@x.com", password: "x" } });
  assert.equal(last.status, 429);
});
