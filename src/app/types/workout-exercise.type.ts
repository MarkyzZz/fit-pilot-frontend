import { ExerciseResponse } from './exercise-response.type';

export type WorkoutExercise = {
    exercise: ExerciseResponse;
    sets: number;
    reps: number;
    restSeconds: number;
};
