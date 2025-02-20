import { Module } from '@nestjs/common';
import { DatabaseModule } from './core/database/database.module';
import { UserModule } from './modules/user/user.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/authentication/authModule';


@Module({
  imports: [
    ConfigModule.forRoot({
          isGlobal: true, // Make the configuration globally available
        }),
    DatabaseModule,
    UserModule,
    AuthModule,
  ],
})
export class AppModule {}
