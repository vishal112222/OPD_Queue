import { Project } from "../model/project.model";
import { BaseDAOInterface } from "../../../core/dao/base-dao-interface";

export interface IProjectDAO extends BaseDAOInterface<Project> {
  findByEmail(email: string): Promise<Project | null>;
}
