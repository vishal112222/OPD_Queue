
import { BaseDAOInterface } from "../../../core/dao/base-dao-interface";
import { RocAssetControlDTO } from "../dtos/RocAssetControl.dto";
import { RocAssetControl } from "../model/RocAssetControl.model";

export interface RocAssetControlDAO extends BaseDAOInterface<RocAssetControl, RocAssetControlDTO> {
  
}
