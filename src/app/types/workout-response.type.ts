import { MuscleGroup } from './muscle-group.type';
import { WorkoutExerciseResponse } from './workout-exercise-response.type';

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
