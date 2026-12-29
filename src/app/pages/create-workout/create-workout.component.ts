import { Component, inject, signal, viewChild } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonToggleChange } from '@angular/material/button-toggle';
import { PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatStepper } from '@angular/material/stepper';
import { Router } from '@angular/router';
import { TablerIconComponent } from 'angular-tabler-icons';
import {
    BodyMapComponent,
    ExerciseMediaComponent,
    MuscleChipListComponent,
    TrainingGoalPickerComponent,
    WorkoutExerciseItemComponent,
} from '@app/components';
import { DIFFICULTY_CLASSES } from '@app/constants';
import { MaterialModule } from '@app/material.module';
import { EstimatedMinutesPipe, TotalSetsPipe } from '@app/pipes';
import { RECOMMENDATIONS_PAGE_SIZE, WorkoutBuilderService } from '@app/services';
import { BodyView, WorkoutResponse } from '@app/types';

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
    ],
    providers: [WorkoutBuilderService],
    templateUrl: './create-workout.component.html',
    styleUrl: './create-workout.component.scss',
})
export class CreateWorkoutComponent {
    private readonly router = inject(Router);
    private readonly snackBar = inject(MatSnackBar);
    private readonly stepper = viewChild.required(MatStepper);

    public readonly builder = inject(WorkoutBuilderService);
    public readonly difficultyClasses = DIFFICULTY_CLASSES;
    public readonly view = signal<BodyView>('front');
    public readonly pageSize = RECOMMENDATIONS_PAGE_SIZE;

    public onViewChange(change: MatButtonToggleChange): void {
        this.view.set(change.value);
    }

    public onPage(event: PageEvent): void {
        this.builder.setPage(event.pageIndex);
    }

    public save(): void {
        this.builder.save().subscribe((workout) => {
            this.stepper().reset();
            this.showSavedMessage(workout);
        });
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
