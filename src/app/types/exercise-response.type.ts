import { ExerciseLevel } from '@app/types/exercise-level.type';

export type ExerciseResponse = {
    id: number;
    name: string;
    force: string;
    level: ExerciseLevel;
    mechanic: string;
    equipment: string;
    category: string;
    primaryMuscles: string[];
    secondaryMuscles: string[];
    instructions: string[];
};
