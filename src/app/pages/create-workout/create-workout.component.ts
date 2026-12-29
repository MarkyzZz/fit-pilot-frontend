import { Component, inject, viewChild } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { WorkoutBuilderComponent } from '@app/components';
import { MaterialModule } from '@app/material.module';
import { ExerciseRecommendationsService, WorkoutDraftService } from '@app/services';
import { WorkoutResponse } from '@app/types';

@Component({
    selector: 'fp-create-workout',
    imports: [
        MaterialModule,
        WorkoutBuilderComponent,
    ],
    providers: [WorkoutDraftService, ExerciseRecommendationsService],
    templateUrl: './create-workout.component.html',
})
export class CreateWorkoutComponent {
    private readonly router = inject(Router);
    private readonly snackBar = inject(MatSnackBar);
    private readonly builder = viewChild.required(WorkoutBuilderComponent);

    public onSaved(workout: WorkoutResponse | undefined): void {
        this.builder().reset();
        this.showSavedMessage(workout);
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
}
