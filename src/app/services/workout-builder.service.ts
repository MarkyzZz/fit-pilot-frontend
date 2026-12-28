import { computed, inject, Injectable, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DUMMY_WORKOUT_EXERCISES, MUSCLE_GROUP_LABELS, TRAINING_GOAL_PRESETS } from '@app/constants';
import {
    ExerciseResponse,
    MuscleGroup,
    RecommendedExercise,
    TrainingGoal,
    WorkoutExercise,
    WorkoutExerciseChanges,
} from '@app/types';

const SECONDS_PER_REP = 3;

/** Holds the state of a workout while it is being built. Provided per page, not as a singleton. */
@Injectable()
export class WorkoutBuilderService {
    private readonly snackBar = inject(MatSnackBar);
    private readonly exercises = signal<ExerciseResponse[]>(DUMMY_WORKOUT_EXERCISES);

    public readonly selectedMuscles = signal<MuscleGroup[]>([]);
    public readonly goal = signal<TrainingGoal>('muscle');
    public readonly workoutExercises = signal<WorkoutExercise[]>([]);

    public readonly nameControl = new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.maxLength(60)],
    });
    private readonly nameStatus = toSignal(this.nameControl.statusChanges, { initialValue: this.nameControl.status });

    public readonly recommendedExercises = computed<RecommendedExercise[]>(() => {
        const selected = this.selectedMuscles();

        return this.exercises()
            .map((exercise) => {
                const primaryMatches = selected.filter((muscle) => exercise.primaryMuscles.includes(muscle));
                const secondaryMatches = selected.filter((muscle) => exercise.secondaryMuscles.includes(muscle));

                return {
                    exercise,
                    matchedMuscles: [...primaryMatches, ...secondaryMatches],
                    isPrimaryMatch: primaryMatches.length > 0,
                };
            })
            .filter((recommendation) => recommendation.matchedMuscles.length > 0)
            .sort(
                (first, second) =>
                    Number(second.isPrimaryMatch) - Number(first.isPrimaryMatch) ||
                    second.matchedMuscles.length - first.matchedMuscles.length,
            );
    });

    public readonly addedExerciseIds = computed(
        () => new Set(this.workoutExercises().map((workoutExercise) => workoutExercise.exercise.id)),
    );
    public readonly totalSets = computed(() =>
        this.workoutExercises().reduce((total, workoutExercise) => total + workoutExercise.sets, 0),
    );
    public readonly estimatedMinutes = computed(() => {
        const seconds = this.workoutExercises().reduce(
            (total, { sets, reps, restSeconds }) => total + sets * (reps * SECONDS_PER_REP + restSeconds),
            0,
        );

        return Math.round(seconds / 60);
    });
    public readonly canSave = computed(() => this.workoutExercises().length > 0 && this.nameStatus() === 'VALID');

    public setMuscles(muscles: MuscleGroup[]): void {
        this.selectedMuscles.set(muscles);
    }

    public toggleMuscle(muscle: MuscleGroup): void {
        this.selectedMuscles.update((muscles) =>
            muscles.includes(muscle) ? muscles.filter((selected) => selected !== muscle) : [...muscles, muscle],
        );
    }

    public clearMuscles(): void {
        this.selectedMuscles.set([]);
    }

    /** Applies the goal's sets, reps and rest to every exercise and to exercises added later. */
    public setGoal(goal: TrainingGoal): void {
        const { sets, reps, restSeconds } = TRAINING_GOAL_PRESETS[goal];

        this.goal.set(goal);
        this.workoutExercises.update((workoutExercises) =>
            workoutExercises.map((workoutExercise) => ({ ...workoutExercise, sets, reps, restSeconds })),
        );
    }

    public isAdded(exerciseId: number): boolean {
        return this.addedExerciseIds().has(exerciseId);
    }

    public findWorkoutExercise(exerciseId: number): WorkoutExercise | undefined {
        return this.workoutExercises().find((workoutExercise) => workoutExercise.exercise.id === exerciseId);
    }

    public toggleExercise(exercise: ExerciseResponse): void {
        if (this.isAdded(exercise.id)) {
            this.removeExercise(exercise.id);
        } else {
            this.addExercise(exercise);
        }
    }

    public addExercise(exercise: ExerciseResponse): void {
        if (this.isAdded(exercise.id)) {
            return;
        }

        const { sets, reps, restSeconds } = TRAINING_GOAL_PRESETS[this.goal()];

        this.workoutExercises.update((workoutExercises) => [
            ...workoutExercises,
            { exercise, sets, reps, restSeconds },
        ]);
    }

    public removeExercise(exerciseId: number): void {
        this.workoutExercises.update((workoutExercises) =>
            workoutExercises.filter((workoutExercise) => workoutExercise.exercise.id !== exerciseId),
        );
    }

    public moveExercise(fromIndex: number, toIndex: number): void {
        const lastIndex = this.workoutExercises().length - 1;

        if (fromIndex === toIndex || toIndex < 0 || toIndex > lastIndex) {
            return;
        }

        this.workoutExercises.update((workoutExercises) => {
            const reordered = [...workoutExercises];
            const [moved] = reordered.splice(fromIndex, 1);
            reordered.splice(toIndex, 0, moved);

            return reordered;
        });
    }

    public updateExercise(exerciseId: number, changes: WorkoutExerciseChanges): void {
        this.workoutExercises.update((workoutExercises) =>
            workoutExercises.map((workoutExercise) =>
                workoutExercise.exercise.id === exerciseId ? { ...workoutExercise, ...changes } : workoutExercise,
            ),
        );
    }

    public muscleLabel(muscle: MuscleGroup): string {
        return MUSCLE_GROUP_LABELS[muscle];
    }

    public save(): void {
        if (!this.canSave()) {
            this.nameControl.markAsTouched();
            return;
        }

        // TODO: Persist the workout through the API once the endpoint is available.
        this.snackBar.open(`"${this.nameControl.value}" saved (demo only)`, 'Close', { duration: 4000 });
    }
}
