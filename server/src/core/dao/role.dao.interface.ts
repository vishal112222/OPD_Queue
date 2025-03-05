import { Role } from "../model/role.model";
import { BaseDAOInterface } from "../dao/base-dao-interface";
import { RoleDTO } from "../dto/Role.dto";

export interface IRoleDAO extends BaseDAOInterface<Role, RoleDTO> {
  findByName(name: string): Promise<Role | null>;
  getPermissionsForRoles(roleName: string[]): Promise<string[]>;
}
