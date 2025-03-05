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

  async getPermissionsForRole(names: string[]): Promise<string[]> {
    const role = await this.model
    .findOne({ name: { $in: names } })
    .exec();
    return role ? role.permissions : [];
  }

  protected mapToDTO(model: Role | null): RoleDTO | null {
    if (!model) return null;
    
    const roleDTO = new RoleDTO();
    roleDTO.id = model._id.toString();
    roleDTO.name = model.name;
    roleDTO.permissions = model.permissions;
    
    return roleDTO;
  }
  
  protected mapToDTOArray(models: Role[]): RoleDTO[] {
    return models.map(model => this.mapToDTO(model)!);
  }
  
  protected mapFromDTO(dto: Partial<RoleDTO>): Partial<Role> {
    if (!dto) return {};
    
    const roleModel: Partial<Role> = {};
    
    if (dto.name !== undefined) roleModel.name = dto.name;
    if (dto.permissions !== undefined) roleModel.permissions = dto.permissions;
    
    return roleModel;
  }
}
