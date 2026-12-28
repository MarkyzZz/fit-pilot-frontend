import { TrainingGoal, TrainingGoalPreset } from '@app/types';

export const TRAINING_GOAL_PRESETS: Record<TrainingGoal, TrainingGoalPreset> = {
    strength: {
        goal: 'strength',
        label: 'Strength',
        sets: 5,
        reps: 5,
        restSeconds: 120,
    },
    muscle: {
        goal: 'muscle',
        label: 'Muscle',
        sets: 3,
        reps: 10,
        restSeconds: 60,
    },
    endurance: {
        goal: 'endurance',
        label: 'Endurance',
        sets: 3,
        reps: 15,
        restSeconds: 30,
    },
};

export const TRAINING_GOALS = Object.keys(TRAINING_GOAL_PRESETS) as TrainingGoal[];
