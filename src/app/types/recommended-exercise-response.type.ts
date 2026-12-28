import { ExerciseResponse } from './exercise-response.type';
import { MatchedMuscleGroup } from './matched-muscle-group.type';

export type RecommendedExerciseResponse = ExerciseResponse & {
    matchedMuscleGroups: MatchedMuscleGroup[];
    isPrimaryMatch: boolean;
};
