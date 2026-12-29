import {
    afterRenderEffect,
    Component,
    computed,
    ElementRef,
    inject,
    input,
    numberAttribute,
    viewChild,
} from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TablerIconComponent } from 'angular-tabler-icons';
import { BodyMapComponent, WorkoutExerciseSummaryComponent } from '@app/components';
import { MaterialModule } from '@app/material.module';
import { MuscleListPipe } from '@app/pipes';
import { WorkoutService } from '@app/services';

@Component({
    selector: 'fp-workout-detail',
    imports: [
        MaterialModule,
        RouterLink,
        DatePipe,
        TablerIconComponent,
        BodyMapComponent,
        WorkoutExerciseSummaryComponent,
        MuscleListPipe,
    ],
    templateUrl: './workout-detail.component.html',
    styleUrl: './workout-detail.component.scss',
})
export class WorkoutDetailComponent {
    private readonly workoutService = inject(WorkoutService);
    private readonly secondsPerRep = 3;
    private readonly heading = viewChild<ElementRef<HTMLElement>>('heading');

    public readonly id = input.required({ transform: numberAttribute });

    public readonly workoutResource = rxResource({
        params: () => ({ id: this.id() }),
        stream: ({ params }) => this.workoutService.getWorkout(params.id),
    });

    public readonly workout = computed(() =>
        this.workoutResource.hasValue() ? this.workoutResource.value().data : undefined,
    );
    public readonly isNotFound = computed(() => {
        const error = this.workoutResource.error();

        return (
            error instanceof HttpErrorResponse &&
            (error.status === HttpStatusCode.NotFound || error.status === HttpStatusCode.Forbidden)
        );
    });
    public readonly hasError = computed(() => this.workoutResource.error() !== undefined);

    public readonly totalSets = computed(() =>
        (this.workout()?.exercises ?? []).reduce((total, workoutExercise) => total + workoutExercise.sets, 0),
    );
    public readonly estimatedMinutes = computed(() => {
        const seconds = (this.workout()?.exercises ?? []).reduce(
            (total, { sets, reps, restSeconds }) => total + sets * (reps * this.secondsPerRep + (restSeconds ?? 0)),
            0,
        );

        return Math.round(seconds / 60);
    });

    public constructor() {
        afterRenderEffect(() => this.heading()?.nativeElement.focus());
    }
}
