import { WorkoutSessionStatus } from '@app/enums';
import { WorkoutSessionExerciseResponse } from '@app/types/workout-session-exercise-response.type';

export type WorkoutSessionResponse = {
    id: number;
    workoutId: number | null;
    name: string;
    status: WorkoutSessionStatus;
    startedAt: string;
    finishedAt: string | null;
    pausedAt: string | null;
    pausedSeconds: number;
    exercises: WorkoutSessionExerciseResponse[];
    createdAt: string;
    updatedAt: string;
};
