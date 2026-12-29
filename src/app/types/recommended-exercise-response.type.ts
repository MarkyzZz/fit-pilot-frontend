import { ExerciseResponse } from '@app/types/exercise-response.type';
import { MatchedMuscleGroup } from '@app/types/matched-muscle-group.type';

export type RecommendedExerciseResponse = ExerciseResponse & {
    matchedMuscleGroups: MatchedMuscleGroup[];
    isPrimaryMatch: boolean;
};
