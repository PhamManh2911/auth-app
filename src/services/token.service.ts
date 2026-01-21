// src/services/token.service.ts
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { TokenPayload } from "../types/app";

class Service {
  signAccessToken(user: Express.User) {
    return jwt.sign(
      {
        sub: user.id,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
      } as TokenPayload,
      env.jwtSecret,
      { expiresIn: env.accessTokenTtl },
    );
  }

  signRefreshToken(user: Express.User) {
    return jwt.sign(
      {
        sub: user.id,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
      } as TokenPayload,
      env.jwtRefreshSecret,
      { expiresIn: env.refreshTokenTtl },
    );
  }
}

export const tokenService = new Service();
