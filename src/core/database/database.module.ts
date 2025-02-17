import { Module, Global } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
 
@Global()
@Module({
  imports: [
    ConfigModule.forRoot(),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URL'),
        // Connection options are now directly in the root object
        minPoolSize: 5,
        maxPoolSize: 20,
        serverSelectionTimeoutMS: 5000,
        // Optional: Add connection hooks
        connectionFactory: (connection) => {
          connection.on('connected', () => {
            console.log('✅ MongoDB Connected');
          });
          connection.on('error', (error) => {
            console.error('❌ MongoDB Connection Error:', error);
          });
          return connection;
        },
      }),
    }),
  ],
  exports: [MongooseModule],
})
export class DatabaseModule {}