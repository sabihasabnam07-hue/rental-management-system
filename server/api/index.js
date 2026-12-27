// Vercel Serverless Function entry point (project Root Directory: server).
// Exports the Express app directly; no app.listen() and no separate startup script.
import "dotenv/config";
import app from "../src/app.js";

export default app;
