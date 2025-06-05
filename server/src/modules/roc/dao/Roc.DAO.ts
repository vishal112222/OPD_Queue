import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { TenantDAO } from "src/core/dao/base-tenant.dao"; 
import { Roc } from "../model/Roc.model";
import { RocDTO } from "../dtos/roc.dto";

@Injectable()
export class RocDAO extends TenantDAO<Roc, RocDTO> implements RocDAO {
  constructor(
    @InjectModel(Roc.name) private readonly RocModel: Model<Roc>
  ) {
    super(RocModel, RocDTO);
  }

  protected modelToDTO(model: Roc | null): RocDTO | null {
    if (!model) return null;
  
    const rocDTO = new RocDTO();
    rocDTO.projectId = model.projectId;
    rocDTO.reqNo = model.reqNo;
    rocDTO.subReqNo = model.subReqNo;
    rocDTO.controlNo = model.controlNo;
    rocDTO.primaryAEStakeholder = model.primaryAEStakeholder;
    return rocDTO;
  }
  
  protected modelToDTOArray(models: Roc[]): RocDTO[] {
    return models.map(model => this.modelToDTO(model)!);
  }
  
  protected dtoToModel(dto: Partial<RocDTO>): Partial<Roc> {
    if (!dto) return {};
  
    const s3Model: Partial<Roc> = {};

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

