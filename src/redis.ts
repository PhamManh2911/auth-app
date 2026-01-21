import { createClient } from "redis";
import { env } from "./config/env";

export const redis = createClient({ url: env.redisUrl });

export const connectRedis = async () => {
  await redis.connect();
  console.log("🔌 Redis connected");
};
