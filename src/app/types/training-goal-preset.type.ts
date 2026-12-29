import { TrainingGoal } from '@app/types/training-goal.type';

export type TrainingGoalPreset = {
    goal: TrainingGoal;
    label: string;
    sets: number;
    reps: number;
    restSeconds: number;
};
