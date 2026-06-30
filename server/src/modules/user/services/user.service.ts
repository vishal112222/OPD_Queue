import { Injectable, Inject, NotFoundException } from "@nestjs/common";
import { IUserDAO } from "../dao/user-dao.interface";
import { DATABASE_CONSTANTS } from "../../../core/database/constant";
import { UserDTO } from "../dtos/User.dto";
import { PasswordHashingService } from "src/modules/authentication/services/password-hasing.service";

@Injectable()
export class UserService {
  constructor(
    @Inject(DATABASE_CONSTANTS.USER_DAO) private readonly userDAO: IUserDAO,
    private readonly passwordHashingService: PasswordHashingService,
  ) {}

  async validateCredentials(
    email: string,
    password: string,
  ): Promise<UserDTO | null> {
    return this.userDAO.validateCredentials(email, password);
  }

  async findUserById(id: string): Promise<UserDTO | null> {
    return this.userDAO.findById(id);
  }

  async findUserByEmail(email: string): Promise<UserDTO | null> {
    return this.userDAO.findByEmail(email);
  }

  async createUser(userData: Partial<UserDTO>): Promise<UserDTO> {
    if (userData.password) {
      userData.password = await this.passwordHashingService.hashPassword(
        userData.password,
      );
    }
    return this.userDAO.create(userData);
  }

  async updateUser(id: string, userData: Partial<UserDTO>): Promise<UserDTO> {
    if (userData.password) {
      userData.password = await this.passwordHashingService.hashPassword(
        userData.password,
      );
    }
    const updated = await this.userDAO.update(id, userData);
    if (!updated) {
      throw new NotFoundException("User not found");
    }
    return updated;
  }

  async updatePassword(id: string, password: string): Promise<void> {
    const hashed = await this.passwordHashingService.hashPassword(password);
    await this.userDAO.update(id, { password: hashed });
  }
}
