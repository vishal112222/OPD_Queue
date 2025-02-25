import { Tenant } from '../model/tenant.models';
import { BaseDAOInterface } from '../../../core/dao/base-dao-interface';

export interface ITenantDAO extends BaseDAOInterface<Tenant> {
  findByEmail(name: string): Promise<Tenant | null>;
}
