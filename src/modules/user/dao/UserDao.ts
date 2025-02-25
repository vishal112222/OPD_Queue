import { Injectable, Logger } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { User } from "../models/user.model";
import { BaseDAO } from "../../../core/dao/base-dao";
import { IUserDAO } from "./user-dao.interface";
import { TenantContextService } from "../../../core/tenant/tenant-context.service";
import { PasswordHashingService } from "src/modules/authentication/services/password-hasing.service";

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

}
