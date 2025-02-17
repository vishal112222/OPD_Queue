import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypegooseModule } from 'nestjs-typegoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './modules/user/user.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
		MongooseModule.forRoot(process.env.MONGO_URL,{ useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000}),
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService], // Remove ConfigModule from providers
})
export class AppModule {}
