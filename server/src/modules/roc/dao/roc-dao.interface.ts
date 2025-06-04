
import { BaseDAOInterface } from "../../../core/dao/base-dao-interface";
import { RocDTO } from "../dtos/roc.dto";
import { Roc } from "../model/Roc.model";

export interface RocDAO extends BaseDAOInterface<Roc, RocDTO> {
  
}
