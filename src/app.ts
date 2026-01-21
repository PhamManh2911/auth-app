import cookieParser from "cookie-parser";
import cors from "cors";
import express, { RequestHandler } from "express";
import passport from "passport";
import { env } from "./config/env";
import { loggerMiddleware } from "./middlewares/loggerMiddleware";
import "./passport";
import authRoutes from "./routers/auth.router";
import orgRoutes from "./routers/org.router";

export const app = express();

app.use(cors({ origin: env.allowOrigins }));
app.use(express.json());
app.use(cookieParser());
app.use(loggerMiddleware);
app.use(passport.initialize() as unknown as RequestHandler);

app.use("/auth", authRoutes);
app.use("/organization", orgRoutes);
