import { MuscleGroup } from '@app/types/muscle-group.type';

export type WorkoutListItemResponse = {
    id: number;
    name: string;
    notes: string | null;
    exerciseCount: number;
    muscleGroups: MuscleGroup[];
    secondaryMuscleGroups: MuscleGroup[];
    createdAt: string;
    updatedAt: string;
};
