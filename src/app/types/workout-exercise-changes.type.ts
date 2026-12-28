import { WorkoutExercise } from './workout-exercise.type';

export type WorkoutExerciseChanges = Partial<Pick<WorkoutExercise, 'sets' | 'reps' | 'restSeconds'>>;
