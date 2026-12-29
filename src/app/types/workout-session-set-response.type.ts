export type WorkoutSessionSetResponse = {
    id: number;
    setNumber: number;
    plannedReps: number | null;
    actualReps: number | null;
    weight: number | null;
    completedAt: string | null;
};
