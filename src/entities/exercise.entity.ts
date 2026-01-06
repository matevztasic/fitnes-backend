import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Workout } from './workout.entity';

@Entity()
export class Exercise {
    @PrimaryGeneratedColumn('uuid')
    id: string; // PK

    @Column()
    name: string;

    @Column('float')
    weight: number;

    @Column()
    reps: number;

    @Column({ default: false })
    is_personal_best: boolean;

    @ManyToOne(() => Workout, workout => workout.exercises)
    @JoinColumn({ name: 'workoutid' }) // FK na workout.id
    workout: Workout;
}
