import { Pipe, PipeTransform } from '@angular/core';
import { WorkoutExerciseResponse } from '@app/types';

@Pipe({
    name: 'estimatedMinutes',
})
export class EstimatedMinutesPipe implements PipeTransform {
    private readonly secondsPerRep = 3;

    public transform(exercises: Pick<WorkoutExerciseResponse, 'sets' | 'reps' | 'restSeconds'>[]): number {
        const seconds = exercises.reduce(
            (total, { sets, reps, restSeconds }) => total + sets * (reps * this.secondsPerRep + (restSeconds ?? 0)),
            0,
        );

        return Math.round(seconds / 60);
    }
}
