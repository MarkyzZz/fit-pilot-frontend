import { ExerciseResponse } from './exercise-response.type';

export type WorkoutExerciseResponse = {
    id: number;
    position: number;
    sets: number;
    reps: number;
    restSeconds: number | null;
    exercise: ExerciseResponse;
};
