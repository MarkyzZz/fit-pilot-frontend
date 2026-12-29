import { Component, input } from '@angular/core';
import { ExerciseDetailsPipe, RestTimePipe } from '@app/pipes';
import { WorkoutExerciseResponse } from '@app/types';
import { ExerciseThumbnailComponent } from '@app/components/exercise-thumbnail/exercise-thumbnail.component';

@Component({
    selector: 'fp-workout-exercise-summary',
    imports: [ExerciseThumbnailComponent, ExerciseDetailsPipe, RestTimePipe],
    templateUrl: './workout-exercise-summary.component.html',
    styleUrl: './workout-exercise-summary.component.scss',
    host: {
        class: 'flex items-center gap-3 rounded-md border border-border bg-light p-3',
    },
})
export class WorkoutExerciseSummaryComponent {
    public readonly item = input.required<WorkoutExerciseResponse>();
}
