import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Workout } from '../entities/workout.entity';
import { Exercise } from '../entities/exercise.entity';
import { WorkoutsService } from './workout.service';
import { WorkoutsController } from './workout.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Workout, Exercise])],
    controllers: [WorkoutsController],
    providers: [WorkoutsService],
})
export class WorkoutsModule {}