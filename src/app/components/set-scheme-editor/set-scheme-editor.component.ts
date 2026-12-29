import { Component, computed, input, output, signal } from '@angular/core';
import { TablerIconComponent } from 'angular-tabler-icons';
import { RestTimePipe } from '@app/pipes';
import { WorkoutExercise, WorkoutExerciseChanges } from '@app/types';
import { NumberStepperComponent } from '@app/components/number-stepper/number-stepper.component';

@Component({
    selector: 'fp-set-scheme-editor',
    imports: [TablerIconComponent, NumberStepperComponent, RestTimePipe],
    templateUrl: './set-scheme-editor.component.html',
    styleUrl: './set-scheme-editor.component.scss',
})
export class SetSchemeEditorComponent {
    public readonly item = input.required<WorkoutExercise>();

    public readonly changed = output<WorkoutExerciseChanges>();

    public readonly isOpen = signal(false);
    public readonly panelId = computed(() => `set-scheme-${this.item().exercise.id}`);

    public toggle(): void {
        this.isOpen.update((isOpen) => !isOpen);
    }
}
