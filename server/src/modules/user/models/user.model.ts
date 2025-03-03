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
  public name: string;

  @Prop({ type: String, required: true })
  public role: string;

  @Prop({ required: true })
  public tenantId: string;

  @Prop({required: true})
  public countryCode:number;

  @Prop({required: true})
  public mobileNumber:number;

  @Prop({ required: true })
  public status: string;

  @Prop({required: true})
  public createdBy: string;
}

export type UserDocument = User & Document;
export const UserSchema = SchemaFactory.createForClass(User);
