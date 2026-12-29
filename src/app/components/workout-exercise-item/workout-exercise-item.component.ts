import { Component, input, output } from '@angular/core';
import { TablerIconComponent } from 'angular-tabler-icons';
import { MaterialModule } from '@app/material.module';
import { WorkoutExercise, WorkoutExerciseChanges } from '@app/types';
import { SetSchemeEditorComponent } from '@app/components/set-scheme-editor/set-scheme-editor.component';

@Component({
    selector: 'fp-workout-exercise-item',
    imports: [MaterialModule, TablerIconComponent, SetSchemeEditorComponent],
    templateUrl: './workout-exercise-item.component.html',
    styleUrl: './workout-exercise-item.component.scss',
})
export class WorkoutExerciseItemComponent {
    public readonly item = input.required<WorkoutExercise>();
    public readonly position = input.required<number>();
    public readonly isFirst = input(false);
    public readonly isLast = input(false);

    public readonly changed = output<WorkoutExerciseChanges>();
    public readonly removed = output<void>();
    public readonly movedUp = output<void>();
    public readonly movedDown = output<void>();
}
