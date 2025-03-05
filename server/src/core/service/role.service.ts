import { Injectable, Inject } from "@nestjs/common";
import { Transactional } from "../decorators/transaction-decorator";
import { Role } from "../model/role.model";
import { IRoleDAO } from "../dao/role.dao.interface";
import { DATABASE_CONSTANTS } from "../database/constant";
import { BaseService } from "./base.service";
import { Connection } from "mongoose";
import { InjectConnection } from "@nestjs/mongoose";

@Injectable()
export class RoleService extends BaseService {
  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.ROLE_DAO) private readonly roleDAO: IRoleDAO,
  ) {
    super(connection);
  }

  async getAllRoles(): Promise<Role[]> {
    return await this.roleDAO.findAll();
  }

  async getPermissionsForRole(roleName: string): Promise<string[]> {
    return await this.roleDAO.getPermissionsForRole(roleName);
  }

  @Transactional()
  async createRole(roleData: Partial<Role>): Promise<Role> {
    return await this.roleDAO.create(roleData);
  }

  async findRoleByName(name: string): Promise<Role | null> {
    return await this.roleDAO.findByName(name);
  }

  @Transactional()
  async updateRolePermissions(
    roleName: string,
    permissions: string[],
  ): Promise<Role | null> {
    const role = await this.roleDAO.findByName(roleName);
    if (!role) return null;

    return await this.roleDAO.update(role._id as string, { permissions });
  }
}
