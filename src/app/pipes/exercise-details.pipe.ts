import { Pipe, PipeTransform } from '@angular/core';
import { ExerciseResponse } from '@app/types';

@Pipe({
    name: 'exerciseDetails',
})
export class ExerciseDetailsPipe implements PipeTransform {
    public transform(exercise: Pick<ExerciseResponse, 'primaryMuscles' | 'equipment'>): string {
        return [exercise.primaryMuscles.join(', '), exercise.equipment].filter(Boolean).join(' · ');
    }
}
