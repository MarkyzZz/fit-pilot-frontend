import { Component, input, output } from '@angular/core';
import { MatChipListboxChange, MatChipsModule } from '@angular/material/chips';
import { MUSCLE_GROUP_LABELS, MUSCLE_GROUPS } from '@app/constants';
import { MuscleGroup } from '@app/types';

@Component({
    selector: 'fp-muscle-chip-list',
    imports: [MatChipsModule],
    templateUrl: './muscle-chip-list.component.html',
    styleUrl: './muscle-chip-list.component.scss',
})
export class MuscleChipListComponent {
    public readonly selectedMuscles = input<MuscleGroup[]>([]);

    public readonly selectionChange = output<MuscleGroup[]>();

    public readonly muscles = MUSCLE_GROUPS;
    public readonly labels = MUSCLE_GROUP_LABELS;

    public onChange(change: MatChipListboxChange): void {
        this.selectionChange.emit(change.value);
    }
}
