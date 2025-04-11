import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { IClientDAO } from "./client-dao.interface";
import { ClientDTO } from "../dto/client.dto";
import { Client } from "../models/client.model";
import { TenantDAO } from "src/core/dao/base-tenant.dao";

@Injectable()
export class ClientDAO extends TenantDAO<Client, ClientDTO> implements IClientDAO {
  constructor(
    @InjectModel(Client.name) private readonly clientModel: Model<Client>
  ) {
    super(clientModel, ClientDTO);
  }

  async findByEmail(email: string): Promise<Client | null> {
    return this.model.findOne({ email }).exec();
  }

  protected modelToDTO(model: Client | null): ClientDTO | null {
    if (!model) return null;
  
    const clientDTO = new ClientDTO();
    clientDTO.clientName = model.clientName;
    clientDTO.address = model.address;
    clientDTO.clientId = model._id.toString();
    clientDTO.createdBy = model.createdBy;
    clientDTO.createdBy = model.createdBy;
    clientDTO.status = model.status;
    clientDTO.tenantId = model.tenantId;
    clientDTO.email = model.email;
    clientDTO.onboardDate = model.onboardDate;
    clientDTO.location=model.location;
    clientDTO.__v = model.__v;
  
    return clientDTO;
  }
  
  protected modelToDTOArray(models: Client[]): ClientDTO[] {
    return models.map(model => this.modelToDTO(model)!);
  }
  
  protected dtoToModel(dto: Partial<ClientDTO>): Partial<Client> {
    if (!dto) return {};
  
    const clientModel: Partial<Client> = {};
  
    if (dto.clientName !== undefined) clientModel.clientName = dto.clientName;
    if (dto.onboardDate !== undefined) clientModel.onboardDate = new Date(dto.onboardDate);
    if (dto.location !== undefined) clientModel.location = dto.location;
    if (dto.email !== undefined) clientModel.email = dto.email;
    if (dto.address !== undefined) clientModel.address = dto.address;
    if (dto.createdBy !== undefined) clientModel.createdBy = dto.createdBy;
    if (dto.status !== undefined) clientModel.status = dto.status;
    //if (dto.tenantId !== undefined) clientModel.tenantId = dto.tenantId;
    
  
    return clientModel;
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

