// Local development entry point: load .env, check settings, connect to MongoDB, start listening.
import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 3000;

for (const key of ["MONGODB_URI", "JWT_SECRET"])
  if (!process.env[key]) throw new Error(`${key} is missing in server/.env`);

// Vercel uses api/index.js (a serverless function), never app.listen().
if (!process.env.VERCEL) {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`Server running: http://localhost:${PORT}`));
  } catch (error) {
    console.error("Server failed to start:", error.message);
    process.exit(1);
  }
}

export default app;
