import { Pipe, PipeTransform } from '@angular/core';
import { WorkoutSessionSetResponse } from '@app/types';

@Pipe({
    name: 'completedSetCount',
})
export class CompletedSetCountPipe implements PipeTransform {
    public transform(sets: WorkoutSessionSetResponse[]): number {
        return sets.filter((set) => set.completedAt !== null).length;
    }
}
