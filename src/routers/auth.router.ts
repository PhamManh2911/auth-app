// src/routes/auth.routes.ts
import { Router } from "express";
import passport from "passport";
import { authService } from "../controllers/auth.controller";
import { authMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.get("/google", authService.googleAuthenticate);

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  authService.googleCallback,
);

router.post("/refresh", authService.refreshToken);
router.get("/me", authMiddleware, authService.getMe);
router.post("/logout", authMiddleware, authService.logout);

export default router;
