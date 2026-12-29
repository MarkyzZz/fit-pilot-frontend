import { WorkoutExerciseRequest } from './workout-exercise-request.type';

export type WorkoutRequest = {
    name: string;
    notes: string | null;
    exercises: WorkoutExerciseRequest[];
};
