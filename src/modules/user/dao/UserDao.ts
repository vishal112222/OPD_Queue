import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../models/user.model';
import { BaseDAO } from '../../../core/dao/base-dao';
import { IUserDAO } from './user-dao.interface';
import { TenantContextService } from '../../authentication/tenant/tenant-context.service';
import { PasswordHashingService } from 'src/modules/authentication/services/password-hasing.service';
import { UserDto } from '../dtos/userdto';

@Injectable()
export class UserDAO extends BaseDAO<User> implements IUserDAO {
  private readonly logger = new Logger(UserDAO.name);
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
    protected readonly tenantContext: TenantContextService,
    private readonly passwordHashingService: PasswordHashingService,
  ) {
    super(userModel);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.model.findOne({ email }).exec();
  }

  async validateCredentials(
    email: string,
    password: string,
  ): Promise<User | null> {
    const user = await this.model.findOne({ email }).exec();
    if (!user) return null;

    const isPasswordValid = await this.passwordHashingService.comparePassword(
      password,
      user.password,
    );
    return isPasswordValid ? user : null;
  }

  // Override create to enforce tenant ID and password
  async create(data: Partial<User>): Promise<User> {
    const tenantId = this.tenantContext.getTenantId();

    if (data.password) {
      data.password = await this.passwordHashingService.hashPassword(
        data.password,
      );
    }

    const createdDocument = new this.model({
      ...data,
      tenantId,
    });
    return await createdDocument.save({ session: this.getSession() });
  }

  async createSuperAdmin(userCreate: UserDto): Promise<User> {
    if (userCreate.password) {
      userCreate.password = await this.passwordHashingService.hashPassword(
        userCreate.password,
      );
    }

    const createdDocument = new this.model({
      ...userCreate,
    });
    return await createdDocument.save({ session: this.getSession() });
  }
}
