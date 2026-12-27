// Connects Mongoose to MongoDB once and reuses the connection across warm serverless invocations.
import mongoose from "mongoose";

let connecting = null;

export default async function connectDB() {
  if (mongoose.connection.readyState === 1) return mongoose.connection; // already connected
  if (!connecting) {
    connecting = mongoose
      .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 })
      .then(({ connection }) => {
        console.log(`MongoDB connected: ${connection.host}`);
        return connection;
      })
      .finally(() => { connecting = null; }); // clear so a later dropped connection can reconnect
  }
  return connecting;
}
