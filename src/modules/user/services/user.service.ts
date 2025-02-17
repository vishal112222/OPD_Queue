import { Injectable, Inject } from '@nestjs/common';
import { IUserDAO } from '../dao/user-dao.interface';
import { User } from '../models/user.model';
import { DATABASE_CONSTANTS } from '../../../core/database/constant';
import { UserDto } from '../dtos/userdto';
import { UserServiceInterface } from './user.interface';
import { baseService } from 'src/core/service/base.service';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { Transactional } from 'src/core/decorators/transaction-decorator';

@Injectable()
export class UserService extends baseService implements UserServiceInterface  {
  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.USER_DAO) private readonly userDAO: IUserDAO
  ) {
    super(connection);
  }
  findByEmail(email: string): Promise<User | null> {
    throw new Error('Method not implemented.');
  }

  @Transactional()
  async createUser(userData: UserDto, session?): Promise<User> {
    return this.userDAO.create(userData, session);
  }

  async findUserById(id: string): Promise<User | null> {
    return this.userDAO.findById(id);
  }

  async findUserByEmail(email: string): Promise<User | null> {
    return this.userDAO.findByEmail(email);
  }

  async updateUser(userData: UserDto): Promise<User> 
  {
    console.log("userDaata service", userData)
    return this.userDAO.update(userData.id,userData);
  }
}