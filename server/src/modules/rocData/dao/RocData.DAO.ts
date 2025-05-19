import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { TenantDAO } from "src/core/dao/base-tenant.dao"; 
import { RocData } from "../model/RocData.model";
import { RocDataDTO } from "../dtos/rocData.dto";

@Injectable()
export class RocDataDAO extends TenantDAO<RocData, RocDataDTO> implements RocDataDAO {
  constructor(
    @InjectModel(RocData.name) private readonly RocDataModel: Model<RocData>
  ) {
    super(RocDataModel, RocDataDTO);
  }

  protected modelToDTO(model: RocData | null): RocDataDTO | null {
    if (!model) return null;
  
    const rocDataDTO = new RocDataDTO();
    rocDataDTO.projectId = model.projectId;
    rocDataDTO.reqNo = model.reqNo;
    rocDataDTO.subReqNo = model.subReqNo;
    rocDataDTO.controlNo = model.controlNo;
    rocDataDTO.stakeholder = model.stakeholder;
    rocDataDTO.deviceType = model.deviceType;
    rocDataDTO.deviceRef = model.deviceRef;
    rocDataDTO.qstnrID = model.qstnrID;
    rocDataDTO.qstnrName = model.qstnrName;
    rocDataDTO.qstnID = model.qstnID;
    rocDataDTO.qstnDesc = model.qstnDesc;
    rocDataDTO.response = model.response;
    rocDataDTO.primaryAEStakeholder = model.primaryAEStakeholder;

    if (model.evidences) {
      rocDataDTO.evidences = model.evidences;
    }

    if (model.qstnFinding) {
      rocDataDTO.qstnFinding = model.qstnFinding;
    }

    if (model.controlFinding) {
      rocDataDTO.controlFinding = model.controlFinding;
    }
    return rocDataDTO;
  }
  
  protected modelToDTOArray(models: RocData[]): RocDataDTO[] {
    return models.map(model => this.modelToDTO(model)!);
  }
  
  protected dtoToModel(dto: Partial<RocDataDTO>): Partial<RocData> {
    if (!dto) return {};
  
    const s3Model: Partial<RocData> = {};

    if (dto.projectId) {
      s3Model.projectId = dto.projectId;
    }
    
    if (dto.reqNo) {
      s3Model.reqNo = dto.reqNo;
    }
    
    if (dto.subReqNo) {
      s3Model.subReqNo = dto.subReqNo;
    }
    
    if (dto.controlNo) {
      s3Model.controlNo = dto.controlNo;
    }
    
    if (dto.stakeholder) {
      s3Model.stakeholder = dto.stakeholder;
    }
    
    if (dto.deviceType) {
      s3Model.deviceType = dto.deviceType;
    }
    
    if (dto.deviceRef) {
      s3Model.deviceRef = dto.deviceRef;
    }
    
    if (dto.qstnrID) {
      s3Model.qstnrID = dto.qstnrID;
    }
    
    if (dto.qstnrName) {
      s3Model.qstnrName = dto.qstnrName;
    }
    
    if (dto.qstnID) {
      s3Model.qstnID = dto.qstnID;
    }
    
    if (dto.qstnDesc) {
      s3Model.qstnDesc = dto.qstnDesc;
    }
    
    if (dto.response) {
      s3Model.response = dto.response;
    }
    
    if (dto.evidences) {
      s3Model.evidences = dto.evidences;
    }
    
    if (dto.qstnFinding) {
      s3Model.qstnFinding = dto.qstnFinding;
    }
    
    if (dto.controlFinding) {
      s3Model.controlFinding = dto.controlFinding;
    }

    if (dto.primaryAEStakeholder) {
      s3Model.primaryAEStakeholder = dto.primaryAEStakeholder;
    }
    
    return s3Model;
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

