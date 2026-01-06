import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ExerciseService } from './exercise.service';

@Controller('exercises') // bolje v množini
export class ExerciseController {
  constructor(private readonly exerciseService: ExerciseService) {}


  @Post()
  create(
      @Body()
      body: { name: string; weight: number; reps: number; workoutid: string },
  ) {
    return this.exerciseService.create(body);
  }


  @Get()
  findAll() {
    return this.exerciseService.findAll();
  }


  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.exerciseService.findOne(id);
  }


  @Patch(':id')
  update(
      @Param('id') id: string,
      @Body() body: Partial<{ name: string; weight: number; reps: number }>,
  ) {
    return this.exerciseService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.exerciseService.remove(id);
  }
}