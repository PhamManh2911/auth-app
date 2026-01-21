import { UserDocument } from "../../models/user.model";

declare global {
  namespace Express {
    interface User extends UserDocument {}
  }
}

declare module "express-serve-static-core" {
  interface Request {
    meta?: Record<string, any>;
  }
}
