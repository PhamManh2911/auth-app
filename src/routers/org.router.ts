import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import { userService } from "../services/user.service";

const router = Router();

router.use(authMiddleware);
router.get("/users", userService.getListUsers);

export default router;
