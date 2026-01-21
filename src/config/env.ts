import dotenv from "dotenv";
import type { StringValue } from "ms";
dotenv.config();

export const env = {
  appName: process.env.AUTH_APP_NAME || "auth-service",
  port: process.env.PORT || 4000,

  mongoUri: process.env.AUTH_APP_MONGO_URI || "mongodb://localhost:27017/auth",

  redisUrl: process.env.AUTH_APP_REDIS_URL || "redis://localhost:6379",

  jwtSecret: process.env.AUTH_APP_JWT_SECRET || "supersecretkey",
  jwtRefreshSecret: process.env.AUTH_APP_JWT_REFRESH_SECRET || "supersecretkey",

  googleClientId: process.env.AUTH_APP_GOOGLE_CLIENT_ID || "default_client_id",
  googleClientSecret:
    process.env.AUTH_APP_GOOGLE_CLIENT_SECRET || "default_client_secret",

  frontendUrl: process.env.AUTH_APP_FRONTEND_URL || "http://localhost:5173",
  sessionSecret: process.env.SESSION_SECRET || "default_session_secret",
  allowOrigins: (
    process.env.AUTH_APP_ALLOW_ORIGINS || "http://localhost:5173"
  ).split(","),

  accessTokenTtl: (process.env.AUTH_APP_ACCESS_TOKEN_TTL ||
    "15m") as StringValue,
  refreshTokenTtl: (process.env.AUTH_APP_REFRESH_TOKEN_TTL ||
    "7d") as StringValue,
};
