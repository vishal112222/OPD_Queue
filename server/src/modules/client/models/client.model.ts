import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { BaseModel, TenantBaseModel } from "src/core/model/base-model";

@Schema()
export class Client extends TenantBaseModel {
    @Prop({ required: true })
    public clientName: string;

    @Prop({ required: true })
    public tenantId: string;

    @Prop({ required: true, type: Date })
    public onboardDate: Date;

    @Prop({ required: true })
    public location: string;

    @Prop({ required: true, unique:true })
    public email: string;

    @Prop({ required: true })
    public address: string;

    @Prop({ required: true })
    public status: string;
}

export type ClientDocument = Client & Document;
export const ClientSchema = SchemaFactory.createForClass(Client);
