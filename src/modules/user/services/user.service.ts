import { Injectable, Inject } from "@nestjs/common";
import { IUserDAO } from "../dao/user-dao.interface";
import { User } from "../models/user.model";
import { DATABASE_CONSTANTS } from "../../../core/database/constant";
import { UserDto } from "../dtos/userdto";
import { UserServiceInterface } from "./user.interface";
import { BaseService } from "src/core/service/base.service";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";
import { Transactional } from "src/core/decorators/transaction-decorator";
import { PasswordHashingService } from "src/modules/authentication/services/password-hasing.service";
@Injectable()
export class UserService extends BaseService implements UserServiceInterface {
  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.USER_DAO) private readonly userDAO: IUserDAO,
    private readonly passwordHashingService: PasswordHashingService,
  ) {
    super(connection);
  }
  findByEmail(email: string): Promise<User | null> {
    throw new Error(`Method not implemented.${email}`);
  }

  @Transactional()
  async createUser(userData: UserDto): Promise<User> {
    if (userData.password) {
      userData.password = await this.passwordHashingService.hashPassword(
        userData.password,
      );
    }
    return this.userDAO.create(userData);
  }

  async findUserById(id: string): Promise<User | null> {
    return this.userDAO.findById(id);
  }

  async findUserByEmail(email: string): Promise<User | null> {
    return this.userDAO.findByEmail(email);
  }

  async updateUser(userData: UserDto): Promise<User> {
    console.log("userDaata service", userData);
    return this.userDAO.update(userData.id, userData);
  }

  async createSuperAdmin(userCreate: UserDto): Promise<User> {
    if (userCreate.password) {
      userCreate.password = await this.passwordHashingService.hashPassword(
        userCreate.password,
      );
    }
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
}
