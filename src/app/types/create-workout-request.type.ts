import { CreateWorkoutExerciseRequest } from './create-workout-exercise-request.type';

export type CreateWorkoutRequest = {
    name: string;
    exercises: CreateWorkoutExerciseRequest[];
};
