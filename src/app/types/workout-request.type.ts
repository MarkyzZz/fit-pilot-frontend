import { WorkoutExerciseRequest } from '@app/types/workout-exercise-request.type';

export type WorkoutRequest = {
    name: string;
    notes: string | null;
    exercises: WorkoutExerciseRequest[];
};
