import { prop, modelOptions } from "@typegoose/typegoose";
import { Document } from "mongoose";

@modelOptions({
  schemaOptions: {
    timestamps: true, // Automatically manage `createdAt` and `updatedAt` timestamps
    versionKey: "__v", // Use `__v` for MongoDB versioning
  },
})
export abstract class BaseModel extends Document {
  @prop({ default: Date.now })
  public createDtTime?: Date; // Date of creation

  @prop()
  public updateDtTime?: Date; // Date of last update

  @prop({ required: true })
  public createdBy: string;
  
  @prop()
  public updatedBy?: string;

  @prop()
  public __v?: number; // Version field for optimistic concurrency control
}
