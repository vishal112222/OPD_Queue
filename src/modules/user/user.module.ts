import { Module } from '@nestjs/common';
import { TypegooseModule } from 'nestjs-typegoose';
import { UsersService } from './services/user.service';
import { UsersController } from './controllers/users.controller';
import { User } from './models/user.model';
import { TypegooseCoreModule } from 'src/typegoose-core/typegoose-core.module';

@Module({
  imports: [TypegooseModule.forFeature(User)],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // Export service to make it available for other modules (like AuthModule)
})
export class UserModule {}
