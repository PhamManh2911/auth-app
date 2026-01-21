// src/controllers/auth.controller.ts
import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import passport from "passport";
import { env } from "../config/env";
import { isSafeRelativePath } from "../helpers/path";
import { redis } from "../redis";
import { tokenService } from "../services/token.service";
import { userService } from "../services/user.service";
import { TokenPayload } from "../types/app";

class Service {
  async googleAuthenticate(req: Request, res: Response, next: NextFunction) {
    // This function is not used since we handle Google authentication in the router directly
    passport.authenticate("google", {
      scope: ["profile", "email"],
      state: req.query.state as string,
    })(req, res, next);
  }

  async googleCallback(req: Request, res: Response) {
    const user = req.user as Express.User;

    const accessToken = tokenService.signAccessToken(user);
    const refreshToken = tokenService.signRefreshToken(user);

    await redis.set(`refresh:${user.id}`, refreshToken, {
      EX: 7 * 24 * 60 * 60,
    });
    // 1️⃣ Extract user intent
    let redirectUrl = "/";

    try {
      const state = JSON.parse(decodeURIComponent(req.query.state as string));
      redirectUrl = state.currentURL || "/";
    } catch {}

    // 2️⃣ Validate (CRITICAL)
    if (!isSafeRelativePath(redirectUrl)) {
      redirectUrl = "/";
    }

    // 🚨 NEVER put tokens in fragment or query in production unless HTTPS
    const url = new URL(`${env.frontendUrl}/auth/callback`);

    url.searchParams.set("access", accessToken);
    url.searchParams.set("refresh", refreshToken);
    url.searchParams.set("redirect", redirectUrl);

    res.redirect(url.toString());
  }

  async getMe(req: Request, res: Response) {
    const user = req.user as Express.User;
    if (!user) {
      return res.sendStatus(401);
    }

    res.json({
      id: user.id,
      email: user.email,
      name: user.name,
      avatar: user.avatar,
    });
  }

  async refreshToken(req: Request, res: Response) {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.sendStatus(401);
    }

    const payload = jwt.verify(
      refreshToken,
      env.jwtRefreshSecret,
    ) as TokenPayload;

    const stored = await redis.get(`refresh:${payload.sub}`);
    if (stored !== refreshToken) {
      return res.sendStatus(401);
    }
    const user = await userService.getUserById(payload.sub);
    if (!user) {
      return res.sendStatus(401);
    }

    res.json({ accessToken: tokenService.signAccessToken(user) });
  }

  async logout(req: Request, res: Response) {
    const payload = jwt.verify(
      req.body.refreshToken,
      env.jwtRefreshSecret,
    ) as any;

    await redis.del(`refresh:${payload.sub}`);
    res.sendStatus(200);
  }
}

export const authService = new Service();
