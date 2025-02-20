import { Injectable, Inject, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { IUserDAO } from '../../user/dao/user-dao.interface';
import { DATABASE_CONSTANTS } from '../../../core/database/constant';
import { BaseService } from '../../../core/service/base.service';
import { Connection } from 'mongoose';
import { InjectConnection } from '@nestjs/mongoose';
import { User } from '../../user/models/user.model';
import { Transactional } from '../../../core/decorators/transaction-decorator';

@Injectable()
export class AuthService extends BaseService {
  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.USER_DAO) private readonly userDAO: IUserDAO,
    private readonly jwtService: JwtService
  ) {
    super(connection);
  }

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.userDAO.validateCredentials(email, password);
    if (!user) {
      return null;
    }
    
    // Don't include password in the returned user object
    const { password: _, ...result } = user.toObject();
    return result;
  }

  async login(user: any) {
    const payload = {
      sub: user._id,
      email: user.email,
      name: user.name,
      role: user.role,
      tenantId: user.tenantId
    };
    
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    };
  }

  @Transactional()
  async register(userData: Partial<User>): Promise<User> {
    const existingUser = await this.userDAO.findByEmail(userData.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }
    
    return await this.userDAO.create(userData);
  }
}