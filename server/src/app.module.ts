import { Logger, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import type { Connection } from 'mongoose';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ProjectsModule } from './projects/projects.module';
import { NotificationsModule } from './notifcations/notifications.module';
import { GoalsModule } from './goals/goals.module';
import { OpenaiModule } from './openai/openai.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { HealthController } from './health.controller';

@Module({
  imports: [
    // for load env in road before use it
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    //DB Connection
    MongooseModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URI'),
        serverSelectionTimeoutMS: 5000,
        retryAttempts: 1,
        bufferCommands: false,
        connectionFactory: (connection: Connection) => {
          const logger = new Logger('MongooseConnection');
          connection.on('connected', () => {
            logger.log('MongoDB connected');
          });
          connection.on('disconnected', () => {
            logger.warn('MongoDB disconnected');
          });
          connection.on('error', (error: Error) => {
            // Log only the error name: messages can embed the connection URI.
            logger.error(`MongoDB connection error: ${error.name}`);
          });
          return connection;
        },
      }),
      inject: [ConfigService],
    }),

    UsersModule,
    AuthModule,
    ProjectsModule,
    NotificationsModule,
    GoalsModule,
    OpenaiModule,
    DashboardModule,
  ],
  controllers: [HealthController],
  providers: [],
})
export class AppModule {}
