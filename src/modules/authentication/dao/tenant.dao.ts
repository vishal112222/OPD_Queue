import { Injectable } from '@nestjs/common';
import { BaseDAO } from 'src/core/dao/base-dao';
import { Tenant, TenantDocument } from '../model/tenant.models';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { PasswordHashingService } from '../services/password-hasing.service';

@Injectable()
export class TenantDAO extends BaseDAO<Tenant> {
  constructor(
    @InjectModel(Tenant.name)
    private readonly tenantModel: Model<TenantDocument>,
    private readonly passwordHashingService: PasswordHashingService,
  ) {
    super(tenantModel);
  }
  async findByEmail(email: string): Promise<Tenant | null> {
    return this.model.findOne({ email }).exec();
  }

  async create(data: Partial<Tenant>): Promise<Tenant> {
    if (data.password) {
      data.password = await this.passwordHashingService.hashPassword(
        data.password,
      );
    }

    const createdDocument = new this.model({
      ...data,
    });
    return await createdDocument.save({ session: this.getSession() });
  }
}
