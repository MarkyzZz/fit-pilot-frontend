import { ExerciseResponse } from '@app/types/exercise-response.type';
import { WorkoutSessionSetResponse } from '@app/types/workout-session-set-response.type';

export type WorkoutSessionExerciseResponse = {
    position: number;
    exercise: ExerciseResponse;
    sets: WorkoutSessionSetResponse[];
};
