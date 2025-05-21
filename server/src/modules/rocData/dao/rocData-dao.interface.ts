
import { BaseDAOInterface } from "../../../core/dao/base-dao-interface";
import { RocDataDTO } from "../dtos/rocData.dto";
import { RocData } from "../model/RocData.model";

export interface RocDataDAO extends BaseDAOInterface<RocData, RocDataDTO> {
  
}
