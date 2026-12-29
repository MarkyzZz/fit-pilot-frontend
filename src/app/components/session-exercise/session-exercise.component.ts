import { Component, input, output } from '@angular/core';
import { TablerIconComponent } from 'angular-tabler-icons';
import { MaterialModule } from '@app/material.module';
import { CompletedSetCountPipe, ExerciseDetailsPipe } from '@app/pipes';
import { WorkoutSessionExerciseResponse, WorkoutSessionSetResponse } from '@app/types';
import { ExerciseThumbnailComponent } from '@app/components/exercise-thumbnail/exercise-thumbnail.component';
import { SessionSetRowComponent } from '@app/components/session-set-row/session-set-row.component';

@Component({
    selector: 'fp-session-exercise',
    imports: [
        MaterialModule,
        TablerIconComponent,
        CompletedSetCountPipe,
        ExerciseDetailsPipe,
        ExerciseThumbnailComponent,
        SessionSetRowComponent,
    ],
    templateUrl: './session-exercise.component.html',
    styleUrl: './session-exercise.component.scss',
})
export class SessionExerciseComponent {
    public readonly sessionId = input.required<number>();
    public readonly item = input.required<WorkoutSessionExerciseResponse>();
    public readonly readOnly = input(false);
    public readonly isAddingSet = input(false);

    public readonly setSaved = output<WorkoutSessionSetResponse>();
    public readonly addSet = output<number>();
}
