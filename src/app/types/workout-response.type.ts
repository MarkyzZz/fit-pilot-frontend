import { WorkoutExerciseResponse } from './workout-exercise-response.type';

export type WorkoutResponse = {
    id: number;
    name: string;
    notes: string | null;
    exercises: WorkoutExerciseResponse[];
    createdAt: string;
    updatedAt: string;
};
