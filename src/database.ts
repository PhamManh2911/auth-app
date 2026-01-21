import mongoose from "mongoose";
import { env } from "./config/env";

export const connectDB = async () => {
  await mongoose.connect(env.mongoUri);
  mongoose.set("debug", true);
  console.log("[DB] Connected successfully");
};
