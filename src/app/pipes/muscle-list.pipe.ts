import { Pipe, PipeTransform } from '@angular/core';
import { MUSCLE_GROUP_LABELS } from '@app/constants';
import { MuscleGroup } from '@app/types';

/** Formats muscle groups as readable labels, e.g. ['chest', 'abs'] → "Chest · Abs". */
@Pipe({
    name: 'muscleList',
})
export class MuscleListPipe implements PipeTransform {
    public transform(muscles: MuscleGroup[], separator = ' · '): string {
        return muscles.map((muscle) => MUSCLE_GROUP_LABELS[muscle]).join(separator);
    }
}
