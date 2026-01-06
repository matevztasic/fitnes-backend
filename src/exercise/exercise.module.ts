import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExerciseService } from './exercise.service';
import { ExerciseController } from './exercise.controller';
import { Exercise } from '../entities/exercise.entity';
import { Workout } from '../entities/workout.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Exercise, Workout])],
  controllers: [ExerciseController],
  providers: [ExerciseService],
})
export class ExerciseModule {}

