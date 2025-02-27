import { Inject, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Role, RoleDocument } from "../model/role.model";
import { BaseDAO } from "../dao/base-dao";
import { IRoleDAO } from "../dao/role.dao.interface";
import { TenantContextService } from "../tenant/tenant-context.service";

@Injectable()
export class RoleDAO extends BaseDAO<Role> implements IRoleDAO {
  constructor(
    @InjectModel(Role.name) private readonly roleModel: Model<RoleDocument>,
    @Inject(TenantContextService)
    protected readonly tenantContext?: TenantContextService,
  ) {
    super(roleModel, tenantContext);
  }

  async findByName(name: string): Promise<Role | null> {
    return this.model
      .findOne({
        name,
        tenantId: this.tenantContext.getTenantId(),
      })
      .exec();
  }

  async getPermissionsForRole(name: string): Promise<string[]> {
    const role = await this.model
    .findOne({
      name
    })
    .exec();
    return role ? role.permissions : [];
  }

  // Override find methods to enforce tenant isolation
  async findById(id: string): Promise<Role | null> {
    return this.model
      .findOne({
        _id: id,
        tenantId: this.tenantContext.getTenantId(),
      })
      .exec();
  }

  async find(query: any = {}): Promise<Role[]> {
    return this.model
      .find({
        ...query,
        tenantId: this.tenantContext.getTenantId(),
      })
      .exec();
  }
}
