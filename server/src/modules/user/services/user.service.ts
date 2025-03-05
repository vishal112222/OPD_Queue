import { Injectable, Inject } from "@nestjs/common";
import { IUserDAO } from "../dao/user-dao.interface";
import { User } from "../models/user.model";
import { DATABASE_CONSTANTS } from "../../../core/database/constant";
import { UserDto } from "../dtos/User.dto";
import { UserServiceInterface } from "./user.interface";
import { BaseService } from "src/core/service/base.service";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";
import { Transactional } from "src/core/decorators/transaction-decorator";
import { PasswordHashingService } from "src/modules/authentication/services/password-hasing.service";
import { updateUserDto } from "../dtos/updateUser.dto";
import { AuthenticatedRequest, RolesEnum } from "../customTypes";
import { RoleService } from "src/core/service/role.service";
import { LookupResponseDto, LookupValueDto } from "../dtos/lookup.dto";


@Injectable()
export class UserService extends BaseService implements UserServiceInterface {
  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.USER_DAO) private readonly userDAO: IUserDAO,
    private readonly passwordHashingService: PasswordHashingService,
    private readonly RoleService: RoleService
  ) {
    super(connection);
  }

  @Transactional()
  async createUser(userData: UserDto,request: AuthenticatedRequest): Promise<User> {

    userData.password = await this.passwordHashingService.hashPassword(
      userData.password || "Test@1234"
    );

    if(request.user){
      userData.createdBy = request.user.sub;
    }
    return this.userDAO.create(userData);
  }

  async findUserById(id: string): Promise<User | null> {
    return this.userDAO.findById(id);
  }

  async findUserByEmail(email: string): Promise<User | null> {
    return this.userDAO.findByEmail(email);
  }

  async updateUser(id: string,userData: updateUserDto): Promise<User> {
    return this.userDAO.update(id, userData);
  }


  async createSuperAdmin(userCreate: UserDto): Promise<User> {
    return this.userDAO.create(userCreate);
  }

  async validateCredentials(
    email: string,
    password: string,
  ): Promise<User | null> {
    const user = await this.findUserByEmail(email)
    if (!user) return null;

    const isPasswordValid = await this.passwordHashingService.comparePassword(
      password,
      user.password,
    );
    return isPasswordValid ? user : null;
  }

  @Transactional()
  async deleteUser(id: string): Promise<{ success: boolean; message: string }> {
    const deletedCount: User = await this.userDAO.update(id,{status:"inActive"})

    if (deletedCount) {
      return {
        success: true,
        message: "User deleted successfully.",
      };
    }
  }

  async allUser(): Promise<User[]>
  {
    return await this.userDAO.findAll();
  }

  async lookUp(): Promise<LookupResponseDto>
  {
    const responseLookUp = await this.RoleService.getAllRoles();

    const formattedValues: LookupValueDto[] = responseLookUp.map(role => ({
      key: role.name,  
      value: RolesEnum[role.name]
    }));
  
    return {
      success: true,
      message: "Lookup values fetched",
      data: {
        category: "roles",
        values: formattedValues
      },
      nextStep: "None"
    };
  }
}
