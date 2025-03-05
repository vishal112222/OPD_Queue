import { Injectable, Logger } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Project } from "../model/project.model";
import { BaseDAO } from "../../../core/dao/base-dao";
import { IProjectDAO } from "./project-dao.interface";
import { TenantContextService } from "../../../core/tenant/tenant-context.service";

@Injectable()
export class ProjectDAO extends BaseDAO<Project> implements IProjectDAO {
  constructor(
    @InjectModel(Project.name) private readonly ProjectModel: Model<Project>,
    protected readonly tenantContext: TenantContextService
  ) {
    super(ProjectModel);
  }

  async findByEmail(email: string): Promise<Project | null> {
    return this.model.findOne({ email }).exec();
  }

}
export { IProjectDAO };

