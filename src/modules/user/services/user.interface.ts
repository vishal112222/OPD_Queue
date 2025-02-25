import { User } from '../models/user.model';
import { BaseServiceInterface } from '../../../core/service/base.service.interface';

export interface UserServiceInterface extends BaseServiceInterface {
  findByEmail(email: string): Promise<User | null>;
}
