import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { RocService } from "./service/Roc.service";
import { RocDAO } from "./dao/Roc.DAO";
import { Roc, RocSchema } from "./model/Roc.model";
import { RocController } from "./controllers/roc.controller";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Roc.name, schema: RocSchema }]),
  ],
  controllers: [RocController],
  providers: [
    {
    provide: DATABASE_CONSTANTS.ROCDATA_DAO,
    useClass: RocDAO,
    },
    RocService,
  ],
  exports: [RocService],
})
export class RocDataModule {}
