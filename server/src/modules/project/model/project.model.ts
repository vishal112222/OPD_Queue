import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { TenantBaseModel } from "src/core/model/base-model";
import { AuditEntity } from "../dtos/auditEntity.dto";

@Schema()
export class Project extends TenantBaseModel {
    @Prop({ required: true })
    public projectName: string;
  
    @Prop({ required: true })
    public description: string;
  
    @Prop({ required: true, type: Date })
    public startDate: Date;
  
    @Prop({ required: true, type: Date })
    public endDate: Date;
  
    @Prop({ required: true,type:Object })
    public client: Object;

    @Prop({ required: true,type:Object })
    public QSA: Object;

    @Prop({ required: true,type:Object })
    public QA: Object;

    @Prop({ required: true,type:Object })
    public auditEntity: AuditEntity;

    @Prop({ required: true })
    public currentAuditStage: string;
  
    @Prop({ required: true })
    public createdBy: string;

    @Prop({required: true})
    public status: string;

    @Prop({ required: true })
    public tenantId: string;

    @Prop({type:Object })
    public scopingQSTRNR?: Object;

    @Prop()
    public fileName?: string;
  
    @Prop()
    public filePath?: string;
  
    @Prop()
    public documentType?: string;
}

export type ProjectDocument = Project & Document;
export const ProjectSchema = SchemaFactory.createForClass(Project);
