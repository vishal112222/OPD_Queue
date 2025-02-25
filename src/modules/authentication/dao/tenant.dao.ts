import { Injectable } from "@nestjs/common";
import { BaseDAO } from "src/core/dao/base-dao";
import { Tenant, TenantDocument } from "../model/tenant.models";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";

@Injectable()
export class TenantDAO extends BaseDAO<Tenant> {
  constructor(
    @InjectModel(Tenant.name)
    private readonly tenantModel: Model<TenantDocument>
  ) {
    super(tenantModel);
  }
  async findByEmail(email: string): Promise<Tenant | null> {
    return this.model.findOne({ email }).exec();
  }
}
