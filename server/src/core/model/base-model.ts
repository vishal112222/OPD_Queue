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


// Tenant-specific model base

export abstract class TenantBaseModel extends BaseModel {
  @prop({ required: true, index: true })
  tenantId: string;
}

// Shared across tenants model base

export abstract class SharedBaseModel extends BaseModel {
  // No tenantId field
}

// System-level model base

export abstract class SystemBaseModel extends BaseModel {
  // No tenantId field
}