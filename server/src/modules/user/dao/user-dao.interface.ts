import { UserDTO } from "../dtos/User.dto";

export interface IUserDAO {
  create(data: Partial<UserDTO>): Promise<UserDTO>;
  findById(id: string): Promise<UserDTO | null>;
  findByEmail(email: string): Promise<UserDTO | null>;
  update(id: string, data: Partial<UserDTO>): Promise<UserDTO | null>;
  findAll(): Promise<UserDTO[]>;
  validateCredentials(email: string, password: string): Promise<UserDTO | null>;
}
