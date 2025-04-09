import { Injectable, Inject } from "@nestjs/common";
import { IUserDAO } from "../dao/user-dao.interface";
import { DATABASE_CONSTANTS } from "../../../core/database/constant";
import { UserDTO } from "../dtos/User.dto";
import { UserServiceInterface } from "./user.interface";
import { BaseService } from "src/core/service/base.service";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";
import { Transactional } from "src/core/decorators/transaction-decorator";
import { PasswordHashingService } from "src/modules/authentication/services/password-hasing.service";
import { updateUserDto } from "../dtos/updateUser.dto";
import { RolesEnum } from "../customTypes";
import { RoleService } from "src/core/service/role.service";
import { LookupResponseDto, LookupValueDto } from "../dtos/lookup.dto";
import { UserStatus } from "src/modules/authentication/Constant";
import { RoleDTO } from "src/core/dto/Role.dto";
import { addUserDTO } from "../dtos/addUser.dto";
import { DEFAULT_QUERY_OPTIONS, QueryOptions } from "src/core/database/query-options.interface";


@Injectable()
export class UserService extends BaseService implements UserServiceInterface {
  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.USER_DAO) private readonly userDAO: IUserDAO,
    private readonly passwordHashingService: PasswordHashingService,
    private readonly roleService: RoleService
  ) {
    super(connection);
  }

  @Transactional()
  async createUser(userData: UserDTO): Promise<addUserDTO> {
    
    userData.password = await this.passwordHashingService.hashPassword(
      userData.password || "Test@1234"
    );
    
    const getRoles: RoleDTO[] = await this.roleService.findRoleByName(userData.roles)
    userData.roles =  getRoles.map(role => role.id);

    const response: UserDTO = await this.userDAO.create(userData);

    const {password, ...result} = response;

     return {
      "success": true,
      "message": "User created successfully.",
      "data": result,
      "createdBy": userData.createdBy
    }    
  }

  async findUserById(id: string): Promise<UserDTO | null> {
    return this.userDAO.findById(id);
  }

  async findUserByEmail(email: string): Promise<UserDTO | null> {
    return this.userDAO.findByEmail(email);
  }

  async updateUser(id: string,userData: updateUserDto): Promise<{message:string,user:UserDTO}> {

    const getRolesIDs: RoleDTO[] = await this.roleService.findRoleByName(userData.roles)
    userData.roles =  getRolesIDs.map(role => role.id);
    const response =  await this.userDAO.update(id, userData);
    const getRoles: RoleDTO[] = await this.roleService.findRoleNameById(response.roles)
    response.roles =  getRoles.map(role => role.name);

    const {password,...result} = response
    return {message:"User Updated Sucessfully", user: result };
  }


  async createSuperAdmin(userCreate: UserDTO): Promise<UserDTO> {
    return this.userDAO.createWithoutTenantFilter(userCreate);
  }

  async validateCredentials(
    email: string,
    password: string,
  ): Promise<UserDTO | null> {
   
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
    const deleted: UserDTO = await this.userDAO.update(id, {status: UserStatus.InActive} )

    if (deleted) {
      return {
        success: true,
        message: "User deleted successfully.",
      };
    }
  }

  async allUser(filter: Record<string, any>, options: QueryOptions): Promise<UserDTO[]>
  {
    const mergedOptions: QueryOptions = {
      ...DEFAULT_QUERY_OPTIONS,
      ...options,
      skip: options.skip ?? ((options.page ? options.page - 1 : 0) * (options.limit ?? DEFAULT_QUERY_OPTIONS.limit!)),
    };
   
    const users = await this.userDAO.find(filter,mergedOptions);

    for (const user of users) {
      if (user.roles && user.roles.length > 0) {
        const roleNames = await this.roleService.findRoleNameById(user.roles);
        user.roles = roleNames.map((role) => role.name);
      }
    }
  
    return users;
  }

  async lookUp(): Promise<LookupResponseDto>
  {
    const responseLookUp = await this.roleService.getAllRoles();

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

  async updatePassword(id:string,password: string){
    password = await this.passwordHashingService.hashPassword(password);
    
    const response  = await this.userDAO.update(id,{password:password,defaultPasswordchange:false})
    if(response){
      return {success:true, message:"Passsword Updated Succesfully."}
    }
  }

  async getuserByroleName(roleName: string, status?: 'active' | 'inActive'): Promise<UserDTO[]> {
    const roleID: RoleDTO[] = await this.roleService.findRoleByName([roleName]);
    const roleIds = roleID.map(role => role.id);
  
    const filter = {
      roles: { $in: roleIds },
      status: status ?? 'active' // use provided status or default to 'active'
    };

    const users = await this.userDAO.find(filter);

    for (const user of users) {
      if (user.roles && user.roles.length > 0) {
        const roleNames = await this.roleService.findRoleNameById(user.roles);
        user.roles = roleNames.map((role) => role.name);
      }
    }
  
    return users;
  }

  async getUserWithouthTenant(filter: any)
  {
    return this.userDAO.findOneWithoutTenantFilter(filter)
  }

}
