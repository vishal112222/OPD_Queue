import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { RocDataService } from "./service/RocData.service";
import { RocDataDAO } from "./dao/RocData.DAO";
import { RocData, RocDataSchema } from "./model/RocData.model";
import { RocDataController } from "./controllers/rocData.controller";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: RocData.name, schema: RocDataSchema }]),
  ],
  controllers: [RocDataController],
  providers: [
    {
    provide: DATABASE_CONSTANTS.ROCDATA_DAO,
    useClass: RocDataDAO,
    },
    RocDataService,
  ],
  exports: [RocDataService],
})
export class RocDataModule {}
