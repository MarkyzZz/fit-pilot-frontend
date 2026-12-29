import { Pipe, PipeTransform } from '@angular/core';
import { WorkoutExerciseResponse } from '@app/types';

@Pipe({
    name: 'totalSets',
})
export class TotalSetsPipe implements PipeTransform {
    public transform(exercises: Pick<WorkoutExerciseResponse, 'sets'>[]): number {
        return exercises.reduce((total, { sets }) => total + sets, 0);
    }
}
