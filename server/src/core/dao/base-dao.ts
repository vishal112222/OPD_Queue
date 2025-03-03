/* eslint-disable @typescript-eslint/no-unused-vars */
import { BaseDAOInterface, UpdateData } from "./base-dao-interface";
import { CheckReferentialIntegrity } from "../decorators/referential-integrity-decorator";
import { Injectable } from "@nestjs/common";
import mongoose, { Model, Document, ClientSession, FilterQuery } from "mongoose";
import { TransactionContext } from "../database/transaction-context";
import { TenantContextService } from "../tenant/tenant-context.service";

@Injectable()
export abstract class BaseDAO<T extends Document>
  implements BaseDAOInterface<T>
{
  constructor(
    protected readonly model: Model<T>,
    protected readonly tenantContext?: TenantContextService
  ) {}

  public getSession(): ClientSession | undefined {
    return TransactionContext.getInstance().getSession();
  }

  protected getTenantId(): string | undefined {
    try {
      return this.tenantContext?.getTenantId();
    } catch (error) {
      // Allow operations without tenant ID in specific cases
      return error;
    }
  }
  // Check if current user is super admin
  protected isSuperAdmin(): boolean {
    try {
      return this.tenantContext?.isSuperAdmin() || false;
    } catch (error) {
      return false;
    }
  }

  protected applyTenantFilter(query: any = {}): FilterQuery<T> {
    const tenantId = this.getTenantId();
    const isSuperAdmin = this.isSuperAdmin();
    // Super admins can access all tenants if they explicitly set a tenantId in query
    if (isSuperAdmin && query.tenantId) {
      return query;
    }
    // Super admins can access all tenants if they pass a special flag
    if (isSuperAdmin && query._bypassTenantFilter === true) {
      // Remove the special flag before sending to MongoDB
      const { _bypassTenantFilter, ...cleanQuery } = query;
      return cleanQuery;
    }
    // Otherwise enforce tenant isolation
    if (tenantId) {
      return { ...query, tenantId };
    }
    return query;
  }

  @CheckReferentialIntegrity("create")
  async create(data: Partial<T>): Promise<T> {

    const filteredData = this.applyTenantFilter(data); // Insert tenatId coming from JWT Auth Guard
    const createdDocument = new this.model(filteredData);
    return await createdDocument.save({ session: this.getSession() });
  }

  @CheckReferentialIntegrity("update")
  async update(id: string, data: UpdateData<T>): Promise<T | null> {
    const document = await this.model.findById(id).exec();
    if (!document) {
      throw new Error("Document not found.");
    }

    const currentVersion = document.__v || 0;
    const incomingVersion = (data.__v as number | undefined) || 0;

    if (incomingVersion && currentVersion !== incomingVersion) {
      throw new Error(
        "Stale write detected. Document has been updated by another process."
      );
    }

    // Remove __v from the data object if it exists
    const { __v, ...updateData } = data;

    return await this.model
      .findOneAndUpdate(
        { _id: id, __v: currentVersion },
        {
          ...updateData,
          updateDtTime: new Date(),
          $inc: { __v: 1 }, // Only increment __v, don't set it directly
        },
        { new: true, session: this.getSession() }
      )
      .exec();
  }

  @CheckReferentialIntegrity("delete")
  async delete(id: string): Promise<boolean>  {
    const document = await this.model.findById(id).exec();
  if (!document) {
    return false; // Return false if the document does not exist
  }

  const result = await this.model.deleteOne({ _id: id }, { session: this.getSession() });

  return result.deletedCount > 0; 
  }

  async findById(
    id: string,
    readPreference: "primary" | "secondary" = "primary",
    session?: ClientSession,
  ): Promise<T | null> {

    const objectId = new mongoose.Types.ObjectId(id);
    return await this.model
      .findById(objectId)
      .read(readPreference)
      .session(session)
      .exec();
  }

  async findAll(
    readPreference: "primary" | "secondary" = "primary"
  ): Promise<T[]> {

    return await this.model
      .find()
      .read(readPreference)
      .exec();
  }

  async count(query: any = {}): Promise<number> {
    return await this.model
      .countDocuments(query)
      .session(this.getSession())
      .exec();
  }

  async exists(query: any): Promise<boolean> {
    const count = await this.model
      .countDocuments(query)
      .session(this.getSession());
    return count > 0;
  }

  async find(
    query: any,
    readPreference: "primary" | "secondary" = "primary"
  ): Promise<T[]> {
    return await this.model
      .find(query)
      .read(readPreference)
      .session(this.getSession())
      .exec();
  }
}
