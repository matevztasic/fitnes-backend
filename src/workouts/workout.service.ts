import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Workout } from '../entities/workout.entity';
import { CreateWorkoutDto } from './workoutdto/create-workout.dto';

@Injectable()
export class WorkoutsService {
    constructor(
        @InjectRepository(Workout)
        private workoutRepo: Repository<Workout>,
    ) {}

    findAll() {
        return this.workoutRepo.find({ relations: ['exercises'], order: { date: 'DESC' } });
    }

    create(dto: CreateWorkoutDto) {
        const workout = this.workoutRepo.create({
            date: new Date(),
            note: dto.note,
            user: undefined,
        });

        return this.workoutRepo.save(workout);
    }
}