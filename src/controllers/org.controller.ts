import { Request, Response } from "express";
import { userService } from "../services/user.service";

class Service {
  async getUsers(req: Request, res: Response) {
    const { cursor, search } = req.query;
    const result = await userService.getListUsers({
      cursor: cursor ? new Date(cursor as string) : null,
      search: search?.toString(),
    });

    res.json(result);
  }
}

export const orgService = new Service();
