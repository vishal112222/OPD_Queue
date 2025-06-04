import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { TenantDAO } from "src/core/dao/base-tenant.dao"; 
import { RocAssetControl } from "../model/rocAssetControl.model";
import { RocAssetControlDTO } from "../dtos/rocAssetControl.dto";

@Injectable()
export class RocAssetControlDAO extends TenantDAO<RocAssetControl, RocAssetControlDTO> implements RocAssetControlDAO {
  constructor(
    @InjectModel(RocAssetControl.name) private readonly rocAssetControlModel: Model<RocAssetControl>
  ) {
    super(rocAssetControlModel, RocAssetControlDTO);
  }

  protected modelToDTO(model: RocAssetControl | null): RocAssetControlDTO | null {
    if (!model) return null;
  
    const rocAssetControlDTO = new RocAssetControlDTO();
    rocAssetControlDTO.projectId = model.projectId;
    rocAssetControlDTO.reqNo = model.reqNo;
    rocAssetControlDTO.subReqNo = model.subReqNo;
    rocAssetControlDTO.controlNo = model.controlNo;
    rocAssetControlDTO.deviceType = model.deviceType;
    rocAssetControlDTO.deviceRef = model.deviceRef;
    rocAssetControlDTO.qstnrID = model.qstnrID;
    rocAssetControlDTO.qstnrName = model.qstnrName;

    if (model.qstnFinding) {
      rocAssetControlDTO.qstnFinding = model.qstnFinding;
    }
    return rocAssetControlDTO;
  }
  
  protected modelToDTOArray(models: RocAssetControl[]): RocAssetControlDTO[] {
    return models.map(model => this.modelToDTO(model)!);
  }
  
  protected dtoToModel(dto: Partial<RocAssetControlDTO>): Partial<RocAssetControl> {
    if (!dto) return {};
  
    const rocAssetControl: Partial<RocAssetControl> = {};

    if (dto.projectId) {
      rocAssetControl.projectId = dto.projectId;
    }
    
    if (dto.reqNo) {
      rocAssetControl.reqNo = dto.reqNo;
    }
    
    if (dto.subReqNo) {
      rocAssetControl.subReqNo = dto.subReqNo;
    }
    
    if (dto.controlNo) {
      rocAssetControl.controlNo = dto.controlNo;
    }
    
    if (dto.deviceType) {
      rocAssetControl.deviceType = dto.deviceType;
    }
    
    if (dto.deviceRef) {
      rocAssetControl.deviceRef = dto.deviceRef;
    }
    
    if (dto.qstnrID) {
      rocAssetControl.qstnrID = dto.qstnrID;
    }
    
    if (dto.qstnrName) {
      rocAssetControl.qstnrName = dto.qstnrName;
    }
    
    if (dto.qstnFinding) {
      rocAssetControl.qstnFinding = dto.qstnFinding;
    }
    
    return rocAssetControl;
  }

  protected isTenantEntity(): boolean {
    return true;
  }
  
  protected isSharedEntity(): boolean{
    return false;
  }
  
  protected isSystemEntity(): boolean {
    return false;
  }

}

