import { Component, inject, input, output, signal, viewChild } from '@angular/core';
import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonToggleChange } from '@angular/material/button-toggle';
import { PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatStepper } from '@angular/material/stepper';
import { TablerIconComponent } from 'angular-tabler-icons';
import { finalize } from 'rxjs';
import { DIFFICULTY_CLASSES } from '@app/constants';
import { MaterialModule } from '@app/material.module';
import { EstimatedMinutesPipe, MuscleLabelPipe, TotalSetsPipe } from '@app/pipes';
import { ExerciseRecommendationsService, WorkoutDraftService, WorkoutService } from '@app/services';
import { BodyView, ValidationErrorResponse, WorkoutResponse } from '@app/types';
import { BodyMapComponent } from '@app/components/body-map/body-map.component';
import { ExerciseMediaComponent } from '@app/components/exercise-media/exercise-media.component';
import { MuscleChipListComponent } from '@app/components/muscle-chip-list/muscle-chip-list.component';
import { TrainingGoalPickerComponent } from '@app/components/training-goal-picker/training-goal-picker.component';
import { WorkoutExerciseItemComponent } from '@app/components/workout-exercise-item/workout-exercise-item.component';

@Component({
    selector: 'fp-workout-builder',
    imports: [
        MaterialModule,
        ReactiveFormsModule,
        TablerIconComponent,
        BodyMapComponent,
        ExerciseMediaComponent,
        MuscleChipListComponent,
        WorkoutExerciseItemComponent,
        TrainingGoalPickerComponent,
        TotalSetsPipe,
        EstimatedMinutesPipe,
        MuscleLabelPipe,
    ],
    templateUrl: './workout-builder.component.html',
    styleUrl: './workout-builder.component.scss',
})
export class WorkoutBuilderComponent {
    private readonly snackBar = inject(MatSnackBar);
    private readonly workoutService = inject(WorkoutService);
    private readonly stepper = viewChild.required(MatStepper);

    public readonly workoutId = input<number>();
    public readonly saveLabel = input.required<string>();

    public readonly saved = output<WorkoutResponse | undefined>();

    public readonly draft = inject(WorkoutDraftService);
    public readonly recommendations = inject(ExerciseRecommendationsService);
    public readonly difficultyClasses = DIFFICULTY_CLASSES;
    public readonly view = signal<BodyView>('front');
    public readonly isSaving = signal(false);

    public onViewChange(change: MatButtonToggleChange): void {
        this.view.set(change.value);
    }

    public onPage(event: PageEvent): void {
        this.recommendations.setPage(event.pageIndex);
    }

    public save(): void {
        if (!this.draft.canSave() || this.isSaving()) {
            this.draft.nameControl.markAsTouched();
            return;
        }

        const workoutId = this.workoutId();
        const request = this.draft.toRequest();
        const save$ =
            workoutId === undefined
                ? this.workoutService.createWorkout(request)
                : this.workoutService.updateWorkout(workoutId, request);

        this.isSaving.set(true);
        save$
            .pipe(finalize(() => this.isSaving.set(false)))
            .subscribe({
                next: (response) => this.saved.emit(response.data),
                error: (error: unknown) => this.handleSaveError(error),
            });
    }

    public reset(): void {
        this.draft.reset();
        this.recommendations.clearMuscles();
        this.stepper().reset();
    }

    private handleSaveError(error: unknown): void {
        const body = error instanceof HttpErrorResponse ? (error.error as ValidationErrorResponse | null) : null;

        if (error instanceof HttpErrorResponse && error.status === HttpStatusCode.UnprocessableEntity && body?.errors) {
            this.draft.setServerErrors(body.errors);
        }

        this.snackBar.open(body?.message ?? 'Could not save the workout. Please try again.', 'Close', {
            duration: 6000,
        });
    }
}
