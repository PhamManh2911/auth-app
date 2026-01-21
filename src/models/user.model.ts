import { getModelForClass, modelOptions, prop } from "@typegoose/typegoose";
import {
  ApplyBasicCreateCasting,
  DeepPartial,
  DefaultIdVirtual,
  HydratedDocument,
  Require_id,
} from "mongoose";
import { TimeStamps } from "../types/app";

@modelOptions({ schemaOptions: { timestamps: true } })
class User extends TimeStamps {
  @prop({ required: true, unique: true })
  email: string;

  @prop()
  name?: string;

  @prop()
  avatar?: string;

  @prop({ select: false })
  googleId?: string;
}

export type UserDocument = HydratedDocument<User> & DefaultIdVirtual;

export type UserPayload = DeepPartial<
  ApplyBasicCreateCasting<Require_id<User>>
>;

export const UserModel = getModelForClass(User);
