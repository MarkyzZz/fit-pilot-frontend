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
import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import { rxResource } from '@angular/core/rxjs-interop';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { TablerIconComponent } from 'angular-tabler-icons';
import { tap } from 'rxjs';
import { WorkoutBuilderComponent } from '@app/components';
import { MaterialModule } from '@app/material.module';
import { ExerciseRecommendationsService, WorkoutDraftService, WorkoutService } from '@app/services';
import { HasUnsavedChanges } from '@app/interfaces';
import { WorkoutResponse } from '@app/types';

@Component({
    selector: 'fp-edit-workout',
    imports: [
        MaterialModule,
        RouterLink,
        TablerIconComponent,
        WorkoutBuilderComponent,
    ],
    providers: [WorkoutDraftService, ExerciseRecommendationsService],
    templateUrl: './edit-workout.component.html',
})
export class EditWorkoutComponent implements HasUnsavedChanges {
    private readonly workoutService = inject(WorkoutService);
    private readonly draft = inject(WorkoutDraftService);
    private readonly recommendations = inject(ExerciseRecommendationsService);
    private readonly router = inject(Router);
    private readonly snackBar = inject(MatSnackBar);
    private readonly heading = viewChild<ElementRef<HTMLElement>>('heading');

    public readonly id = input.required({ transform: numberAttribute });

    private readonly hasValidId = computed(() => Number.isInteger(this.id()) && this.id() > 0);

    public readonly workoutResource = rxResource({
        params: () => (this.hasValidId() ? { id: this.id() } : undefined),
        stream: ({ params }) =>
            this.workoutService.getWorkout(params.id).pipe(tap((response) => this.fillDraft(response.data))),
    });

    public readonly workout = computed(() =>
        this.workoutResource.hasValue() ? this.workoutResource.value().data : undefined,
    );
    public readonly isNotFound = computed(() => {
        const error = this.workoutResource.error();

        return (
            !this.hasValidId() ||
            (error instanceof HttpErrorResponse &&
                (error.status === HttpStatusCode.NotFound || error.status === HttpStatusCode.Forbidden))
        );
    });

    public constructor() {
        afterRenderEffect(() => this.heading()?.nativeElement.focus());
    }

    public hasUnsavedChanges(): boolean {
        return this.workout() !== undefined && this.draft.hasUnsavedChanges();
    }

    public onSaved(workout: WorkoutResponse | undefined): void {
        this.draft.markSaved();
        void this.router.navigate(['/workouts', this.id()]);
        this.snackBar.open(workout ? `"${workout.name}" saved` : 'Changes saved', 'Close', { duration: 4000 });
    }

    private fillDraft(workout: WorkoutResponse | undefined): void {
        if (workout === undefined) {
            return;
        }

        this.draft.load(workout);
        this.recommendations.setMuscles(workout.muscleGroups);
    }
}
