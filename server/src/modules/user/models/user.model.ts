import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { BaseModel } from "src/core/model/base-model";

@Schema()
export class User extends BaseModel {
  @Prop({ required: true, unique: true })
  public email: string;

  @Prop({ required: true })
  public username: string;

  @Prop({ required: true })
  public password: string;

  @Prop()
  public firstName?: string;

  @Prop()
  public lastName?: string;

  @Prop({ type: String, required: true })
  public role: string;

  @Prop({ required: true })
  public tenantId: string;

  @Prop({ required: true })
  public status: string;
}

export type UserDocument = User & Document;
export const UserSchema = SchemaFactory.createForClass(User);
