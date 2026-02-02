import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { User } from './user.entity';
import { Exercise } from './exercise.entity';

@Entity()
export class Workout {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    date: Date;

    @Column({ nullable: true })
    note?: string;

    @ManyToOne(() => User, user => user.workouts, { nullable: true })
    @JoinColumn({ name: 'userid' })
    user?: User; // ✅ undefined namesto null

    @OneToMany(() => Exercise, exercise => exercise.workout)
    exercises: Exercise[];
}
