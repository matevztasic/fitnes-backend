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

  async create(data: {
    name: string;
    weight?: any;
    reps?: any;
    workoutId: string;
  }) {
    const workout = await this.workoutRepo.findOne({
      where: { id: data.workoutId },
    });

    if (!workout) {
      throw new Error('Workout not found');
    }

    const exerciseName = (data.name || '').toLowerCase().trim();
    if (!exerciseName) {
      throw new Error('Exercise name is required');
    }

    const weight = Number(data.weight);
    const reps = Number(data.reps);

    const safeWeight = isNaN(weight) ? 0 : weight;
    const safeReps = isNaN(reps) ? 0 : reps;

    if (safeWeight === 0 && safeReps === 0) {
      throw new Error('Weight or reps must be provided');
    }

    const usesWeight = safeWeight > 0;
    const newScore = usesWeight ? safeWeight : safeReps;

    /**
     * 🔥 KLJUČ:
     * PB računamo PER VAJO (name),
     * NE glede na workout
     */

    // 1️⃣ Izklopi VSE stare PB-je za TO VAJO
    await this.exerciseRepo.update(
        {
          name: exerciseName,
          is_personal_best: true,
        },
        { is_personal_best: false },
    );

    // 2️⃣ Poišči najboljši obstoječi rezultat za TO VAJO
    const allExercises = await this.exerciseRepo.find({
      where: { name: exerciseName },
    });

    let bestScore = 0;

    for (const ex of allExercises) {
      const score =
          usesWeight && ex.weight > 0
              ? ex.weight
              : ex.reps;

      if (score > bestScore) {
        bestScore = score;
      }
    }

    const isPersonalBest = newScore > bestScore;

    // 3️⃣ Shrani novo vajo
    const exercise = this.exerciseRepo.create({
      name: exerciseName,
      weight: safeWeight,
      reps: safeReps,
      workout,
      is_personal_best: isPersonalBest,
    });

    return this.exerciseRepo.save(exercise);
  }

  findAll() {
    return this.exerciseRepo.find({ relations: ['workout'] });
  }

  findOne(id: string) {
    return this.exerciseRepo.findOne({
      where: { id },
      relations: ['workout'],
    });
  }

  async update(
      id: string,
      data: Partial<{ name: string; weight: number; reps: number }>,
  ) {
    await this.exerciseRepo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.exerciseRepo.delete(id);
    return { deleted: true };
  }
}
