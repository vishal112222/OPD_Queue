import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../models/user.model';
import { BaseDAO } from '../../../core/dao/base-dao';
import { IUserDAO } from './user-dao.interface';

@Injectable()
export class UserDAO extends BaseDAO<User> implements IUserDAO {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>
  ) {
    super(userModel);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.model.findOne({ email }).exec();
  }
}
