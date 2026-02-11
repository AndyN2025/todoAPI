import { MiddlewareConsumer, Module } from '@nestjs/common';
import { LoggerMiddleware } from './logger/logger.middleware'
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksModule } from './tasks/tasks.module';
import { Task } from './tasks/entities/task.entity'
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5433,
      username: 'postgres',
      password: 'postgres',
      database: 'nest_tasks',
      entities: [Task],
      autoLoadEntities: true,
      synchronize: true, // создает таблицы автоматически (для dev)
    }),
    TasksModule,
    AuthModule,
  ],
})

export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
