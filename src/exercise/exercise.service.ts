import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Exercise } from '../entities/exercise.entity';
import { Workout } from '../entities/workout.entity';

@Injectable()
export class ExerciseService {
  constructor(
      @InjectRepository(Exercise)
      private exerciseRepo: Repository<Exercise>,
      @InjectRepository(Workout)
      private workoutRepo: Repository<Workout>,
  ) {}

  // Ustvari novo vajo
  async create(data: { name: string; weight: number; reps: number; workoutid: string }) {
    // Poišči workout, kamor dodajamo vajo
    const workout = await this.workoutRepo.findOne({
      where: { id: data.workoutid },
      relations: ['exercises'],
    });

    if (!workout) throw new Error('Workout not found');

    // Preveri, če je personal best
    const maxWeight = workout.exercises
        .filter(e => e.name === data.name)
        .reduce((max, e) => (e.weight > max ? e.weight : max), 0);

    const isPersonalBest = data.weight > maxWeight;

    const exercise = this.exerciseRepo.create({
      ...data,
      workout,
      is_personal_best: isPersonalBest,
    });

    return this.exerciseRepo.save(exercise);
  }

  // Prikaži vse vaje
  findAll() {
    return this.exerciseRepo.find({ relations: ['workout'] });
  }

  // Prikaži eno vajo (po id)
  findOne(id: string) {
    return this.exerciseRepo.findOne({ where: { id }, relations: ['workout'] });
  }

  // Posodobi vajo
  async update(id: string, data: Partial<{ name: string; weight: number; reps: number }>) {
    await this.exerciseRepo.update(id, data);
    return this.findOne(id);
  }

  // Izbriši vajo
  async remove(id: string) {
    await this.exerciseRepo.delete(id);
    return { deleted: true };
  }
}

