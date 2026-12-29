import { WorkoutExercise } from '@app/types/workout-exercise.type';

export type WorkoutExerciseChanges = Partial<Pick<WorkoutExercise, 'sets' | 'reps' | 'restSeconds'>>;
