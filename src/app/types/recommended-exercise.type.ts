import { ExerciseResponse } from './exercise-response.type';
import { MuscleGroup } from './muscle-group.type';

export type RecommendedExercise = {
    exercise: ExerciseResponse;
    matchedMuscles: MuscleGroup[];
    isPrimaryMatch: boolean;
};
