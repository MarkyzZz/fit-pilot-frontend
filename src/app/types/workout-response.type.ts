import { MuscleGroup } from '@app/types/muscle-group.type';
import { WorkoutExerciseResponse } from '@app/types/workout-exercise-response.type';

export type WorkoutResponse = {
    id: number;
    name: string;
    notes: string | null;
    muscleGroups: MuscleGroup[];
    secondaryMuscleGroups: MuscleGroup[];
    exercises: WorkoutExerciseResponse[];
    createdAt: string;
    updatedAt: string;
};
