import { User } from "../models/user.model";
import { BaseDAOInterface } from "../../../core/dao/base-dao-interface";
import { UserDto } from "../dtos/userdto";

export interface IUserDAO extends BaseDAOInterface<User> {
  findByEmail(email: string): Promise<User | null>;
  validateCredentials(email: string, password: string): Promise<User | null>;
  createSuperAdmin(User: UserDto): Promise<User | null>;
}
