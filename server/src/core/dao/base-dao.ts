/* eslint-disable @typescript-eslint/no-unused-vars */
import { BaseDAOInterface } from "./base-dao-interface";
import { CheckReferentialIntegrity } from "../decorators/referential-integrity-decorator";
import { ForbiddenException, Inject, Injectable } from "@nestjs/common";
import {
  Model,
  ClientSession,
  FilterQuery,
} from "mongoose";
import { TransactionContext } from "../database/transaction-context";
import { TenantContextService } from "../tenant/tenant-context.service";
import { BaseModel } from "../model/base-model";
import { UserContextService } from "../service/user-context.service";
import { QueryOptions } from "../database/query-options.interface";

@Injectable()
export abstract class BaseDAO<TModel extends BaseModel, TDTO>
  implements BaseDAOInterface<TModel, TDTO>
{
  constructor(
    protected readonly model: Model<TModel>,
    @Inject(TenantContextService)
    private readonly tenantContext?: TenantContextService,
    @Inject(UserContextService)
    private readonly userContext?: UserContextService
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

  protected getCurrentUserId(): string {
    try {
      return this.userContext.getUserId() || "system";
    } catch (error) {
      console.log(error)
      return "system";
    }
  }

  protected applyTenantFilter(query: any = {}): FilterQuery<TModel> {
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

  protected abstract modelToDTO(model: TModel | null): TDTO | null;
  protected abstract modelToDTOArray(models: TModel[]): TDTO[];
  protected abstract dtoToModel(dto: Partial<TDTO>): Partial<TModel>;

  @CheckReferentialIntegrity("create")
  async create(data: Partial<TDTO>): Promise<TDTO> {
    console.log("data aaya kya idhar",data)
    const authenticatedTenantId = this.getTenantId();
    console.log("authenticatedTenantId",authenticatedTenantId)
    const isSuperAdmin = this.isSuperAdmin();
    const currentUserId = this.getCurrentUserId();
console.log("called here not")
    // Convert DTO to model data
    const modelData = this.dtoToModel(data);
    // Check for tenant mismatch - unless super admin
    if (
      !isSuperAdmin &&
      (modelData as any).tenantId &&
      authenticatedTenantId &&
      (modelData as any).tenantId !== authenticatedTenantId
    ) {
      throw new ForbiddenException(
        "Tenant mismatch: Cannot create records for other tenants"
      );
    }

    // Set tenant ID and audit fields
    let documentData: any = {
      ...modelData,
      createdBy: currentUserId, // Add creator ID
    };

    // Set tenant ID based on context or super admin override
    if (isSuperAdmin && (modelData as any).tenantId) {
      documentData.tenantId = (modelData as any).tenantId;
    } else if (authenticatedTenantId) {
      documentData.tenantId = authenticatedTenantId;
    }

    const createdDocument = new this.model(documentData);

    // Get session from transaction context if available
    const session = this.getSession();
    const savedModel = await createdDocument.save({ session });

    // Convert model to DTO before returning
    return this.modelToDTO(savedModel)!;
  }

  @CheckReferentialIntegrity("update")
  async update(id: string, data: Partial<TDTO>): Promise<TDTO | null> {
    // Convert DTO to model data
    const modelData = this.dtoToModel(data);

    // Extract fields that shouldn't be directly updated
    // Create a clean update object without protected fields
    const updateData: any = {};

    // Copy all properties except protected ones
    Object.keys(modelData).forEach((key) => {
      if (!["tenantId", "__v", "createdBy", "_id", "id"].includes(key)) {
        updateData[key] = (modelData as any)[key];
      }
    });
    const isSuperAdmin = this.isSuperAdmin();
    const currentUserId = this.getCurrentUserId();

    // Apply tenant filter to query
    const query = this.applyTenantFilter({ _id: id });

    // Check document existence with tenant filtering
    const document = await this.model.findOne(query).exec();
    if (!document) {
      throw new Error("Document not found or belongs to another tenant");
    }

    const currentVersion = document.__v || 0;
    const incomingVersion = (modelData.__v as number | undefined) || 0;

    if (incomingVersion && currentVersion !== incomingVersion) {
      throw new Error(
        "Stale write detected. Document has been updated by another process."
      );
    }

    if (isSuperAdmin && (modelData as any).tenantId) {
      updateData.tenantId = (modelData as any).tenantId;
    }

    // Add audit information - who updated this record
    updateData.updatedBy = currentUserId;
    updateData.updateDtTime = new Date();

    // Get session from transaction context if available
    const session = this.getSession();

    const updatedModel = await this.model
      .findOneAndUpdate(
        query,
        {
          ...updateData,
          $inc: { __v: 1 },
        },
        { new: true, session }
      )
      .exec();

    // Convert model to DTO before returning
    return this.modelToDTO(updatedModel);
  }

  @CheckReferentialIntegrity("delete")
  async delete(id: string): Promise<boolean> {
    // Apply tenant filter to query
    const query = this.applyTenantFilter({ _id: id });

    const document = await this.model.findOne(query).exec();
    if (!document) {
      throw new Error("Document not found or belongs to another tenant");
    }

    // Get session from transaction context if available
    const session = this.getSession();

    const result = await this.model.deleteOne(query, { session });

    // Return true if something was deleted, false otherwise
    return result.deletedCount > 0;
  }

  async findById(id: string, options?: QueryOptions): Promise<TDTO | null> {
    const query = this.model.findOne(this.applyTenantFilter({ _id: id }));

    // Apply query options and session if available
    this.applyQueryOptions(query, options);

    const model = await query.exec();
    return this.modelToDTO(model);
  }

  async findOne(
    filter: any = {},
    options?: QueryOptions
  ): Promise<TDTO | null> {
    const query = this.model.findOne(this.applyTenantFilter(filter));

    // Apply query options and session if available
    this.applyQueryOptions(query, options);

    const model = await query.exec();
    return this.modelToDTO(model);
  }


  async findAll(options?: QueryOptions): Promise<TDTO[]> {
    const query = this.model.find(this.applyTenantFilter({}));

    // Apply query options and session if available
    this.applyQueryOptions(query, options);

    const models = await query.exec();
    return this.modelToDTOArray(models);
  }

  async find(filter: any = {}, options?: QueryOptions): Promise<TDTO[]> {
    const query = this.model.find(this.applyTenantFilter(filter));

    // Apply query options and session if available
    this.applyQueryOptions(query, options);

    const models = await query.exec();
    return this.modelToDTOArray(models);
  }

  async count(filter: any = {}): Promise<number> {
    const session = this.getSession();

    return this.model
      .countDocuments(this.applyTenantFilter(filter))
      .session(session)
      .exec();
  }

  async exists(filter: any): Promise<boolean> {
    const session = this.getSession();

    const result = await this.model
      .exists(this.applyTenantFilter(filter))
      .session(session);

    return result !== null;
  }

  async aggregate(pipeline: any[], options?: QueryOptions): Promise<any[]> {
    // Add tenant filter as first stage of pipeline for non-super-admins
    const tenantId = this.getTenantId();
    const isSuperAdmin = this.isSuperAdmin();

    if (tenantId && !isSuperAdmin) {
      pipeline.unshift({ $match: { tenantId } });
    }

    const aggregation = this.model.aggregate(pipeline);

    // Apply read preference if specified
    if (options?.readPreference) {
      aggregation.read(options.readPreference);
    }

    // Apply session if available from transaction context
    const session = this.getSession();
    if (session) {
      aggregation.session(session);
    }

    return aggregation.exec();
  }

  // Helper method to apply query options - now with read preference
  protected applyQueryOptions(query: any, options?: QueryOptions): void {
    if (!options) return;

    // Apply read preference for eventual consistency
    if (options.readPreference) {
      query.read(options.readPreference);
    }

    // Apply population
    if (options.populate) {
      query.populate(options.populate);
    }

    // Apply sorting
    if (options.sort) {
      query.sort(options.sort);
    }

    // Apply pagination
    if (options.skip !== undefined) {
      query.skip(options.skip);
    }

    if (options.limit !== undefined) {
      query.limit(options.limit);
    }

    // Apply field selection
    if (options.select) {
      query.select(options.select);
    }

    // Apply lean option
    if (options.lean) {
      query.lean(options.lean);
    }

    // Always apply session from transaction context if available
    const session = this.getSession();
    if (session) {
      query.session(session);
    }
  }
}
