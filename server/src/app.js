// Express app: global middleware, API routes, then the 404 and error handlers.
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import connectDB from "./config/db.js";
import { errorHandler, notFound } from "./middlewares/error.middleware.js";
import { apiLimiter } from "./middlewares/rateLimit.middleware.js";
import authRoutes from "./routes/auth.routes.js";
import bookingRoutes from "./routes/booking.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import propertyRoutes from "./routes/property.routes.js";
import tenantRoutes from "./routes/tenant.routes.js";
import userRoutes from "./routes/user.routes.js";

const app = express();
const origins = (process.env.CLIENT_URL || "http://localhost:5173").split(",").map((o) => o.trim().replace(/\/$/, ""));

app.set("trust proxy", 1); // Render runs behind a proxy; needed so rate limiting sees each visitor's IP
app.use(helmet());
app.use(cors({ origin: origins }));
app.use(express.json({ limit: "1mb" }));
if (process.env.NODE_ENV !== "test") app.use(morgan("dev"));
app.use("/api", apiLimiter);
// Serverless functions import this app directly (server.js is not used), so ensure
// MongoDB is connected before any database-dependent route runs. The promise is
// cached in db.js, so warm invocations and concurrent requests share one connection.
app.use("/api", async (req, res, next) => {
  await connectDB();
  next();
});

app.get("/", (req, res) => res.json({ success: true, message: "Rental Management API is running" }));
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/tenants", tenantRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
