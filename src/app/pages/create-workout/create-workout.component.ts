import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonToggleChange } from '@angular/material/button-toggle';
import { PageEvent } from '@angular/material/paginator';
import { MatStepper } from '@angular/material/stepper';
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
import { RECOMMENDATIONS_PAGE_SIZE, WorkoutBuilderService } from '@app/services';
import { BodyView } from '@app/types';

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
    ],
    providers: [WorkoutBuilderService],
    templateUrl: './create-workout.component.html',
    styleUrl: './create-workout.component.scss',
})
export class CreateWorkoutComponent {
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

    public save(stepper: MatStepper): void {
        this.builder.save(() => stepper.reset());
    }
}
