import { Module } from '@nestjs/common';
import { TypegooseModule } from 'nestjs-typegoose';
import { UserService } from './services/user.service';
import { UserController } from './controllers/user.controller';
import { UserModel } from './models/user.model';
import { TypegooseCoreModule } from 'src/typegoose-core/typegoose-core.module';

@Module({
  imports: [
    TypegooseModule.forFeature(UserModel), // Register UserModel in Typegoose
  ],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService,TypegooseCoreModule], // Export service to make it available for other modules (like AuthModule)
})
export class UserModule {}
