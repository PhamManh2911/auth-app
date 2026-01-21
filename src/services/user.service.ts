import { UserModel, UserPayload } from "../models/user.model";

class Service {
  async getUserById(id: string) {
    const user = await UserModel.findById(id);

    if (!user) {
      throw new Error("User not found");
    }
    return user;
  }

  async getUserByEmail(email: string) {
    const user = await UserModel.findOne({ email });

    return user;
  }

  async createUser(data: UserPayload) {
    const user = await UserModel.create(data);
    return user;
  }

  async getListUsers(queries: { cursor?: Date | null; search?: string }) {
    const { cursor, search } = queries;
    const filter = cursor ? { createdAt: { $lt: cursor } } : {};
    if (search) {
      Object.assign(filter, {
        $or: [{ name: { $regex: search, $options: "i" } }],
      });
    }
    const limit = 20;
    const users = await UserModel.find(filter).limit(limit).lean();
    const hasMore =
      users.length === limit
        ? await UserModel.exists({
            ...filter,
            createdAt: { $lt: users[users.length - 1].createdAt },
          })
        : false;

    return { data: users, hasMore };
  }
}

export const userService = new Service();
