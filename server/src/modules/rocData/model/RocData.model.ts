import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { TenantBaseModel } from "src/core/model/base-model";

export type ControlFindingFieldType =
  | 'complianceStatus'
  | 'detailedFinding'
  | 'validationMethod'
  | 'modeOfAssessment';

@Schema()
export class RocData extends TenantBaseModel {

  @Prop({ required: true })
  public projectId: string;

  @Prop({ required: true })
  public reqNo: string;

  @Prop({ required: true })
  public subReqNo: string;

  @Prop({ required: true, unique:true })
  public controlNo: string;

  @Prop({ required: true })
  public stakeholder: string;

  @Prop({ required: true })
  public deviceType: string;

  @Prop({ required: true })
  public deviceRef: string;

  @Prop({ required: true })
  public qstnrID: string;

  @Prop({ required: true })
  public qstnrName: string;

  @Prop({ required: true })
  public qstnID: string;

  @Prop({ required: true })
  public qstnDesc: string;

  @Prop({ required: true })
  public response: string;

  @Prop({ type: [String], required: false })
  public evidences?: string[];

  @Prop({ required: false })
  public qstnFinding?: string;

  @Prop({ required: true, unique: false })
  public primaryAEStakeholder: string;

  @Prop({
    required: false,
    enum: ['complianceStatus', 'detailedFinding', 'validationMethod', 'modeOfAssessment'],
  })
  public controlFinding?: ControlFindingFieldType;
}

export type RocDataDocument = RocData & Document;
export const RocDataSchema = SchemaFactory.createForClass(RocData);
