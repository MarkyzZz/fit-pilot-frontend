import { Pipe, PipeTransform } from '@angular/core';
import { MUSCLE_GROUP_LABELS } from '@app/constants';
import { MuscleGroup } from '@app/types';

@Pipe({
    name: 'muscleLabel',
})
export class MuscleLabelPipe implements PipeTransform {
    public transform(muscle: MuscleGroup): string {
        return MUSCLE_GROUP_LABELS[muscle];
    }
}
