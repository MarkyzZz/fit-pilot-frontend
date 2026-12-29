import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import { computed, inject, Injectable, linkedSignal, signal } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { MUSCLE_GROUP_LABELS, TRAINING_GOAL_PRESETS } from '@app/constants';
import {
    ExerciseResponse,
    MuscleGroup,
    RecommendedExerciseResponse,
    TrainingGoal,
    ValidationErrorResponse,
    WorkoutExercise,
    WorkoutExerciseChanges,
} from '@app/types';
import { WorkoutService } from './workout.service';

const SECONDS_PER_REP = 3;
const DEFAULT_GOAL: TrainingGoal = 'muscle';
export const RECOMMENDATIONS_PAGE_SIZE = 12;

/** Holds the state of a workout while it is being built. Provided per page, not as a singleton. */
@Injectable()
export class WorkoutBuilderService {
    private readonly router = inject(Router);
    private readonly snackBar = inject(MatSnackBar);
    private readonly workoutService = inject(WorkoutService);

    public readonly selectedMuscles = signal<MuscleGroup[]>([]);
    public readonly goal = signal<TrainingGoal>(DEFAULT_GOAL);
    public readonly workoutExercises = signal<WorkoutExercise[]>([]);
    public readonly isSaving = signal(false);

    /** Zero-based, as MatPaginator counts. Goes back to the first page when the selected muscles change. */
    public readonly pageIndex = linkedSignal({ source: this.selectedMuscles, computation: () => 0 });

    public readonly nameControl = new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.maxLength(60)],
    });
    private readonly nameStatus = toSignal(this.nameControl.statusChanges, { initialValue: this.nameControl.status });

    private readonly recommendationsResource = rxResource({
        params: () => {
            const muscles = this.selectedMuscles();

            return muscles.length > 0 ? { muscles, page: this.pageIndex() + 1 } : undefined;
        },
        stream: ({ params }) =>
            this.workoutService.getRecommendations(params.muscles, params.page, RECOMMENDATIONS_PAGE_SIZE),
    });

    public readonly recommendedExercises = computed<RecommendedExerciseResponse[]>(() =>
        this.recommendationsResource.hasValue() ? (this.recommendationsResource.value().data ?? []) : [],
    );
    public readonly recommendationsTotal = computed(() =>
        this.recommendationsResource.hasValue() ? this.recommendationsResource.value().meta.total : 0,
    );
    public readonly isLoadingRecommendations = this.recommendationsResource.isLoading;
    public readonly hasRecommendationsError = computed(() => this.recommendationsResource.error() !== undefined);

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

    public setPage(pageIndex: number): void {
        this.pageIndex.set(pageIndex);
    }

    public reloadRecommendations(): void {
        this.recommendationsResource.reload();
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

    /** Sends the workout to the API. Calls onSaved after the builder has been reset. */
    public save(onSaved: () => void): void {
        if (!this.canSave() || this.isSaving()) {
            this.nameControl.markAsTouched();
            return;
        }

        const name = this.nameControl.value.trim();

        this.isSaving.set(true);
        this.workoutService
            .createWorkout({
                name,
                exercises: this.workoutExercises().map(({ exercise, sets, reps, restSeconds }) => ({
                    exercise_id: exercise.id,
                    sets,
                    reps,
                    rest_seconds: restSeconds,
                })),
            })
            .pipe(finalize(() => this.isSaving.set(false)))
            .subscribe({
                next: (response) => {
                    this.showSavedMessage(name, response.data?.id);
                    this.reset();
                    onSaved();
                },
                error: (error: unknown) => this.handleSaveError(error),
            });
    }

    private showSavedMessage(name: string, workoutId: number | undefined): void {
        if (workoutId === undefined) {
            this.snackBar.open(`"${name}" saved`, 'Close', { duration: 4000 });
            return;
        }

        this.snackBar
            .open(`"${name}" saved`, 'View', { duration: 6000 })
            .onAction()
            .subscribe(() => void this.router.navigate(['/workouts', workoutId]));
    }

    private handleSaveError(error: unknown): void {
        const body = error instanceof HttpErrorResponse ? (error.error as ValidationErrorResponse | null) : null;
        const nameError = body?.errors?.['name']?.[0];

        if (error instanceof HttpErrorResponse && error.status === HttpStatusCode.UnprocessableEntity && nameError) {
            this.nameControl.setErrors({ server: nameError });
            this.nameControl.markAsTouched();
        }

        this.snackBar.open(body?.message ?? 'Could not save the workout. Please try again.', 'Close', {
            duration: 6000,
        });
    }

    private reset(): void {
        this.selectedMuscles.set([]);
        this.goal.set(DEFAULT_GOAL);
        this.workoutExercises.set([]);
        this.nameControl.reset();
    }
}
