import { Component, input, output } from '@angular/core';
import { MatButtonToggleChange } from '@angular/material/button-toggle';
import { TRAINING_GOAL_PRESETS, TRAINING_GOALS } from '@app/constants';
import { MaterialModule } from '@app/material.module';
import { TrainingGoal } from '@app/types';

@Component({
    selector: 'fp-training-goal-picker',
    imports: [MaterialModule],
    templateUrl: './training-goal-picker.component.html',
    styleUrl: './training-goal-picker.component.scss',
})
export class TrainingGoalPickerComponent {
    public readonly goal = input.required<TrainingGoal | null>();

    public readonly goalChange = output<TrainingGoal>();

    public readonly goals = TRAINING_GOALS;
    public readonly presets = TRAINING_GOAL_PRESETS;

    public onChange(change: MatButtonToggleChange): void {
        this.goalChange.emit(change.value);
    }
}
