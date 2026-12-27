import mongoose from "mongoose";

export async function connectDB(url = process.env.MONGO_URL) {
  if (!url) {
    console.warn("MONGO_URL is not set, so sign-up and login won't work yet.");
    return;
  }
  const { connection } = await mongoose.connect(url, {
    serverSelectionTimeoutMS: 5000,
  });
  console.log(`Connected to MongoDB at ${connection.host}`);
}
