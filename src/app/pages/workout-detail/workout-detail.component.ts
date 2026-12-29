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
import { BodyMapPairComponent, WorkoutExerciseSummaryComponent } from '@app/components';
import { MaterialModule } from '@app/material.module';
import { EstimatedMinutesPipe, MuscleListPipe, TotalSetsPipe } from '@app/pipes';
import { WorkoutService } from '@app/services';

@Component({
    selector: 'fp-workout-detail',
    imports: [
        MaterialModule,
        RouterLink,
        DatePipe,
        TablerIconComponent,
        BodyMapPairComponent,
        WorkoutExerciseSummaryComponent,
        MuscleListPipe,
        TotalSetsPipe,
        EstimatedMinutesPipe,
    ],
    templateUrl: './workout-detail.component.html',
    styleUrl: './workout-detail.component.scss',
})
export class WorkoutDetailComponent {
    private readonly workoutService = inject(WorkoutService);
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

    public constructor() {
        afterRenderEffect(() => this.heading()?.nativeElement.focus());
    }
}
