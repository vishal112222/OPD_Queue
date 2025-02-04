import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypegooseModule } from 'nestjs-typegoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/authentication/AuthModule';
import configuration from './config/configuration';
import { UserModule } from './modules/user/user.module';
import { TypegooseCoreModule } from './typegoose-core/typegoose-core.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    TypegooseCoreModule,
    UserModule,
  ],
  providers: [UserModule],
})
export class AppModule {}
