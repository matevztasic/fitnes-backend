import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Workout } from './entities/workout.entity';
import { Exercise } from './entities/exercise.entity';
import { ExerciseModule } from './exercise/exercise.module';
import {WorkoutsModule} from "./workouts/workout.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      entities: [User, Workout, Exercise],
      synchronize: false,
    }),
    WorkoutsModule,
    ExerciseModule,
  ],
})
export class AppModule {}
