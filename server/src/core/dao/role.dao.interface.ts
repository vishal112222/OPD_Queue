import { Role } from "../model/role.model";
import { BaseDAOInterface } from "../dao/base-dao-interface";

export interface IRoleDAO extends BaseDAOInterface<Role> {
  findByName(name: string): Promise<Role | null>;
  getPermissionsForRole(roleName: string): Promise<string[]>;
}
