import {
    afterRenderEffect,
    Component,
    computed,
    ElementRef,
    inject,
    input,
    numberAttribute,
    signal,
    viewChild,
} from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import { rxResource } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { TablerIconComponent } from 'angular-tabler-icons';
import { filter, finalize } from 'rxjs';
import { ConfirmDialogComponent, WorkoutExerciseSummaryComponent, WorkoutSummaryComponent } from '@app/components';
import { MaterialModule } from '@app/material.module';
import { ActiveSessionService, WorkoutService, WorkoutSessionService } from '@app/services';
import { ConfirmDialogData, WorkoutResponse } from '@app/types';

@Component({
    selector: 'fp-workout-detail',
    imports: [
        MaterialModule,
        RouterLink,
        DatePipe,
        TablerIconComponent,
        WorkoutExerciseSummaryComponent,
        WorkoutSummaryComponent,
    ],
    templateUrl: './workout-detail.component.html',
    styleUrl: './workout-detail.component.scss',
})
export class WorkoutDetailComponent {
    private readonly workoutService = inject(WorkoutService);
    private readonly workoutSessionService = inject(WorkoutSessionService);
    private readonly activeSessionService = inject(ActiveSessionService);
    private readonly dialog = inject(MatDialog);
    private readonly router = inject(Router);
    private readonly snackBar = inject(MatSnackBar);
    private readonly heading = viewChild<ElementRef<HTMLElement>>('heading');

    public readonly id = input.required({ transform: numberAttribute });
    public readonly isDeleting = signal(false);
    public readonly isStarting = signal(false);
    public readonly activeSession = this.activeSessionService.session;

    private readonly hasValidId = computed(() => Number.isInteger(this.id()) && this.id() > 0);

    public readonly workoutResource = rxResource({
        params: () => (this.hasValidId() ? { id: this.id() } : undefined),
        stream: ({ params }) => this.workoutService.getWorkout(params.id),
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

    public start(workout: WorkoutResponse): void {
        this.isStarting.set(true);
        this.workoutSessionService
            .start(workout.id)
            .pipe(finalize(() => this.isStarting.set(false)))
            .subscribe({
                next: ({ data }) => {
                    if (data) {
                        this.activeSessionService.set(data);
                        void this.router.navigate(['/workout-sessions', data.id]);
                    }
                },
                error: (error: unknown) =>
                    this.snackBar.open(
                        error instanceof HttpErrorResponse && error.status === HttpStatusCode.Conflict
                            ? 'You already have a workout in progress. Finish or cancel it first.'
                            : 'Could not start the workout. Please try again.',
                        'Close',
                        { duration: 6000 },
                    ),
            });
    }

    public confirmDelete(workout: WorkoutResponse): void {
        this.dialog
            .open<ConfirmDialogComponent, ConfirmDialogData, boolean>(ConfirmDialogComponent, {
                width: '400px',
                data: {
                    title: `Delete "${workout.name}"?`,
                    message: 'It will be removed from My workouts.',
                    confirmLabel: 'Delete',
                    destructive: true,
                },
            })
            .afterClosed()
            .pipe(filter(Boolean))
            .subscribe(() => this.delete(workout));
    }

    private delete(workout: WorkoutResponse): void {
        this.isDeleting.set(true);
        this.workoutService
            .deleteWorkout(workout.id)
            .pipe(finalize(() => this.isDeleting.set(false)))
            .subscribe({
                next: () => {
                    void this.router.navigate(['/workouts']);
                    this.snackBar.open(`"${workout.name}" deleted`, 'Close', { duration: 4000 });
                },
                error: () =>
                    this.snackBar.open('Could not delete the workout. Please try again.', 'Close', {
                        duration: 6000,
                    }),
            });
    }
}
