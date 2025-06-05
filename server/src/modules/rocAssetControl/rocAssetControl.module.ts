import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { RocAssetControlService } from "./service/rocAssetControl.service";
import { RocAssetControlDAO } from "./dao/rocAssetControl.DAO";
import { RocAssetControl, RocAssetControlSchema } from "./model/rocAssetControl.model";
import { RocAssetControlController } from "./controllers/rocAssetControl.controller";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: RocAssetControl.name, schema: RocAssetControlSchema }]),
  ],
  controllers: [RocAssetControlController],
  providers: [
    {
    provide: DATABASE_CONSTANTS.RocAssetControl_DAO,
    useClass: RocAssetControlDAO,
    },
    RocAssetControlService,
  ],
  exports: [RocAssetControlService],
})
export class RocAssetControlModule {}
