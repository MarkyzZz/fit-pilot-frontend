import { computed, Injectable, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, Validators } from '@angular/forms';
import { TRAINING_GOAL_PRESETS } from '@app/constants';
import {
    ExerciseResponse,
    TrainingGoal,
    WorkoutExercise,
    WorkoutExerciseChanges,
    WorkoutRequest,
    WorkoutResponse,
} from '@app/types';

/** Holds the state of a workout while it is being built. Provided per page, not as a singleton. */
@Injectable()
export class WorkoutDraftService {
    private readonly defaultGoal: TrainingGoal = 'muscle';

    public readonly goal = signal<TrainingGoal | null>(this.defaultGoal);
    public readonly exercises = signal<WorkoutExercise[]>([]);
    public readonly nameControl = new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.maxLength(60)],
    });
    public readonly notesControl = new FormControl('', {
        nonNullable: true,
        validators: [Validators.maxLength(2000)],
    });

    private readonly nameStatus = toSignal(this.nameControl.statusChanges, { initialValue: this.nameControl.status });
    private readonly notesStatus = toSignal(this.notesControl.statusChanges, {
        initialValue: this.notesControl.status,
    });
    private savedRequest = '';
    private readonly addedExerciseIds = computed(
        () => new Set(this.exercises().map((workoutExercise) => workoutExercise.exercise.id)),
    );

    public readonly canSave = computed(
        () => this.exercises().length > 0 && this.nameStatus() === 'VALID' && this.notesStatus() === 'VALID',
    );

    /** Applies the goal's sets, reps and rest to every exercise and to exercises added later. */
    public setGoal(goal: TrainingGoal): void {
        const { sets, reps, restSeconds } = TRAINING_GOAL_PRESETS[goal];

        this.goal.set(goal);
        this.exercises.update((workoutExercises) =>
            workoutExercises.map((workoutExercise) => ({ ...workoutExercise, sets, reps, restSeconds })),
        );
    }

    public isAdded(exerciseId: number): boolean {
        return this.addedExerciseIds().has(exerciseId);
    }

    public findExercise(exerciseId: number): WorkoutExercise | undefined {
        return this.exercises().find((workoutExercise) => workoutExercise.exercise.id === exerciseId);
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

        const { sets, reps, restSeconds } = TRAINING_GOAL_PRESETS[this.goal() ?? this.defaultGoal];

        this.exercises.update((workoutExercises) => [...workoutExercises, { exercise, sets, reps, restSeconds }]);
    }

    public removeExercise(exerciseId: number): void {
        this.exercises.update((workoutExercises) =>
            workoutExercises.filter((workoutExercise) => workoutExercise.exercise.id !== exerciseId),
        );
    }

    public moveExercise(fromIndex: number, toIndex: number): void {
        const lastIndex = this.exercises().length - 1;

        if (fromIndex === toIndex || toIndex < 0 || toIndex > lastIndex) {
            return;
        }

        this.exercises.update((workoutExercises) => {
            const reordered = [...workoutExercises];
            const [moved] = reordered.splice(fromIndex, 1);
            reordered.splice(toIndex, 0, moved);

            return reordered;
        });
    }

    public updateExercise(exerciseId: number, changes: WorkoutExerciseChanges): void {
        this.exercises.update((workoutExercises) =>
            workoutExercises.map((workoutExercise) =>
                workoutExercise.exercise.id === exerciseId ? { ...workoutExercise, ...changes } : workoutExercise,
            ),
        );
    }

    public setServerErrors(errors: Record<string, string[]>): void {
        const fields = [
            { message: errors['name']?.[0], control: this.nameControl },
            { message: errors['notes']?.[0], control: this.notesControl },
        ];

        for (const { message, control } of fields) {
            if (message) {
                control.setErrors({ server: message });
                control.markAsTouched();
            }
        }
    }

    public toRequest(): WorkoutRequest {
        return {
            name: this.nameControl.value.trim(),
            notes: this.notesControl.value.trim() || null,
            exercises: this.exercises().map(({ exercise, sets, reps, restSeconds }) => ({
                exercise_id: exercise.id,
                sets,
                reps,
                rest_seconds: restSeconds,
            })),
        };
    }

    public load(workout: WorkoutResponse): void {
        const defaultRestSeconds = TRAINING_GOAL_PRESETS[this.defaultGoal].restSeconds;

        this.goal.set(null);
        this.exercises.set(
            workout.exercises.map(({ exercise, sets, reps, restSeconds }) => ({
                exercise,
                sets,
                reps,
                restSeconds: restSeconds ?? defaultRestSeconds,
            })),
        );
        this.nameControl.reset(workout.name);
        this.notesControl.reset(workout.notes ?? '');
        this.markSaved();
    }

    public markSaved(): void {
        this.savedRequest = JSON.stringify(this.toRequest());
    }

    public hasUnsavedChanges(): boolean {
        return JSON.stringify(this.toRequest()) !== this.savedRequest;
    }

    public reset(): void {
        this.goal.set(this.defaultGoal);
        this.exercises.set([]);
        this.nameControl.reset();
        this.notesControl.reset();
    }
}
