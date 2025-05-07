
import { BaseDAOInterface } from "../../../core/dao/base-dao-interface";
import { AuditDTO } from "../dtos/audit.dto";
import { Audit } from "../model/audit.model";

export interface IAuditDAO extends BaseDAOInterface<Audit, AuditDTO> {
  
}
