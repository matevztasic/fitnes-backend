import { Controller, Get, Post, Body } from '@nestjs/common';
import { WorkoutsService } from './workout.service';
import { CreateWorkoutDto } from './workoutdto/create-workout.dto';

@Controller('workouts')
export class WorkoutsController {
    constructor(private readonly workoutsService: WorkoutsService) {}

    @Get()
    findAll() {
        return this.workoutsService.findAll();
    }

    @Post()
    create(@Body() dto: CreateWorkoutDto) {
        return this.workoutsService.create(dto);
    }
}