import { Component, inject, signal, viewChild } from '@angular/core';
import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonToggleChange } from '@angular/material/button-toggle';
import { PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatStepper } from '@angular/material/stepper';
import { Router } from '@angular/router';
import { TablerIconComponent } from 'angular-tabler-icons';
import { finalize } from 'rxjs';
import {
    BodyMapComponent,
    ExerciseMediaComponent,
    MuscleChipListComponent,
    TrainingGoalPickerComponent,
    WorkoutExerciseItemComponent,
} from '@app/components';
import { DIFFICULTY_CLASSES } from '@app/constants';
import { MaterialModule } from '@app/material.module';
import { EstimatedMinutesPipe, MuscleLabelPipe, TotalSetsPipe } from '@app/pipes';
import { ExerciseRecommendationsService, WorkoutDraftService, WorkoutService } from '@app/services';
import { BodyView, ValidationErrorResponse, WorkoutResponse } from '@app/types';

@Component({
    selector: 'fp-create-workout',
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
    providers: [WorkoutDraftService, ExerciseRecommendationsService],
    templateUrl: './create-workout.component.html',
    styleUrl: './create-workout.component.scss',
})
export class CreateWorkoutComponent {
    private readonly router = inject(Router);
    private readonly snackBar = inject(MatSnackBar);
    private readonly workoutService = inject(WorkoutService);
    private readonly stepper = viewChild.required(MatStepper);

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

        this.isSaving.set(true);
        this.workoutService
            .createWorkout(this.draft.toRequest())
            .pipe(finalize(() => this.isSaving.set(false)))
            .subscribe({
                next: (response) => {
                    this.reset();
                    this.showSavedMessage(response.data);
                },
                error: (error: unknown) => this.handleSaveError(error),
            });
    }

    private reset(): void {
        this.draft.reset();
        this.recommendations.clearMuscles();
        this.stepper().reset();
    }

    private showSavedMessage(workout: WorkoutResponse | undefined): void {
        if (workout === undefined) {
            this.snackBar.open('Workout saved', 'Close', { duration: 4000 });
            return;
        }

        this.snackBar
            .open(`"${workout.name}" saved`, 'View', { duration: 6000 })
            .onAction()
            .subscribe(() => void this.router.navigate(['/workouts', workout.id]));
    }

    private handleSaveError(error: unknown): void {
        const body = error instanceof HttpErrorResponse ? (error.error as ValidationErrorResponse | null) : null;
        const nameError = body?.errors?.['name']?.[0];

        if (error instanceof HttpErrorResponse && error.status === HttpStatusCode.UnprocessableEntity && nameError) {
            this.draft.setNameError(nameError);
        }

        this.snackBar.open(body?.message ?? 'Could not save the workout. Please try again.', 'Close', {
            duration: 6000,
        });
    }
}
