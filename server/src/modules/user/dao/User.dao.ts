import { Injectable, Logger } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import mongoose, { Model } from "mongoose";
import { User } from "../models/user.model";
import { BaseDAO } from "../../../core/dao/base-dao";
import { IUserDAO } from "./user-dao.interface";
import { TenantContextService } from "../../../core/tenant/tenant-context.service";
import { UserDTO } from "../dtos/User.dto";
import bcrypt from "bcryptjs/umd/types";
import { QueryOptions } from "src/core/database/query-options.interface";

@Injectable()
export class UserDAO extends BaseDAO<User, UserDTO> implements IUserDAO {
  private readonly logger = new Logger(UserDAO.name);
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>
  ) {
    super(userModel);
  }

  protected mapToDTO(model: User | null): UserDTO | null {
    if (!model) return null;
    
    const userDTO = new UserDTO();
    userDTO.id = model._id.toString();
    userDTO.name = model.name;
    userDTO.email = model.email;
    userDTO.createDtTime = model.createDtTime;
    userDTO.updateDtTime = model.updateDtTime;
    userDTO.createdBy = model.createdBy;
    userDTO.updatedBy = model.updatedBy;
    
    // Convert role ObjectIds to strings
    userDTO.roles = model.roles.map(role => role.toString());
    
    return userDTO;
  }

  protected mapToDTOArray(models: User[]): UserDTO[] {
    return models.map(model => this.mapToDTO(model)!);
  }

  protected mapFromDTO(dto: Partial<UserDTO>): Partial<User> {
    if (!dto) return {};
    
    const userModel: Partial<User> = {};
    
    if (dto.name !== undefined) userModel.name = dto.name;
    if (dto.email !== undefined) userModel.email = dto.email;
    
    // Convert role strings to ObjectIds if present
    if (dto.roles !== undefined) {
      userModel.roles = dto.roles.map(role => new mongoose.Types.ObjectId(role));
    }
    
    return userModel;
  }

  async findByEmail(email: string, options?: QueryOptions): Promise<UserDTO | null> {
    return this.findOne({ email }, options);
  }

  async validateCredentials(email: string, password: string): Promise<UserDTO | null> {
    // This is a special case that doesn't use tenant filtering
    const user = await this.model.findOne({ email }).exec();
    if (!user) return null;
    
    const isPasswordValid = await bcrypt.compare(password, user.password);
    return isPasswordValid ? this.mapToDTO(user) : null;
  }

}
