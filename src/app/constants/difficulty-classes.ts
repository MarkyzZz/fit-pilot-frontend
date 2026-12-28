import { ExerciseLevel } from '@app/types';

export const DIFFICULTY_CLASSES: Record<ExerciseLevel, string> = {
    beginner: 'bg-success/10 text-success',
    intermediate: 'bg-warning/10 text-warning',
    expert: 'bg-error/10 text-error',
};
