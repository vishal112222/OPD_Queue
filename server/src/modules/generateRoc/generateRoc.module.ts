import { Module } from '@nestjs/common';
import { AppendixModule } from '../appendix/appendix.module';
import { AuthModule } from '../authentication/AuthModule';
import { UserModule } from '../user/user.module';
import { RocDataPartOneModule } from '../part-I-assessment-overview/roc-data-part-one.module';
import { RocControlFindingModule } from '../RocControlFinding/rocControlFinding.module';
import { GenerateRocController } from './controllers/generateRoc.controller';
import { GenerateRocService } from './service/generateRoc.service';

@Module({
  imports: [
    RocDataPartOneModule,
    RocControlFindingModule,
    AppendixModule,
    AuthModule,
    UserModule,
  ],
  controllers: [GenerateRocController],
  providers: [GenerateRocService],
  exports: [GenerateRocService],
})
export class GenerateRocModule {}
