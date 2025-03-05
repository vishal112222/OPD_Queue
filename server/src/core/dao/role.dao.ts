import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Role, RoleDocument } from "../model/role.model";
import { BaseDAO } from "../dao/base-dao";
import { IRoleDAO } from "../dao/role.dao.interface";
import { RoleDTO } from "../dto/Role.dto";

@Injectable()
export class RoleDAO extends BaseDAO<Role, RoleDTO> implements IRoleDAO {
  constructor(
    @InjectModel(Role.name) private readonly roleModel: Model<RoleDocument>,
  ) {
    super(roleModel);
  }

  async findByName(name: string): Promise<Role | null> {
    return this.model
      .findOne({
        name
      })
      .exec();
  }

  async getPermissionsForRoles(names: string[]): Promise<string[]> {
    const roles = await this.model
      .find({ name: { $in: names } })
      .exec();
  
    const permissions = roles.flatMap(role => role.permissions);
  
    return [...new Set(permissions)];
  }
  

  protected modelToDTO(model: Role | null): RoleDTO | null {
    if (!model) return null;
    
    const roleDTO = new RoleDTO();
    roleDTO.id = model._id.toString();
    roleDTO.name = model.name;
    roleDTO.permissions = model.permissions;
    
    return roleDTO;
  }
  
  protected modelToDTOArray(models: Role[]): RoleDTO[] {
    return models.map(model => this.modelToDTO(model)!);
  }
  
  protected dtoToModel(dto: Partial<RoleDTO>): Partial<Role> {
    if (!dto) return {};
    
    const roleModel: Partial<Role> = {};
    
    if (dto.name !== undefined) roleModel.name = dto.name;
    if (dto.permissions !== undefined) roleModel.permissions = dto.permissions;
    
    return roleModel;
  }
}
